import "@testing-library/jest-dom";

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
  notFound: jest.fn(),
}));

jest.mock("@tanstack/react-virtual", () => ({
  useVirtualizer: ({ count }: { count: number }) => {
    // Only return up to 5 items to avoid JSDOM performance issues with userEvent
    const limit = Math.min(count, 5);
    return {
      getVirtualItems: () => Array.from({ length: limit }).map((_, i) => ({
        index: i,
        key: i,
        start: i * 90,
        size: 90
      })),
      getTotalSize: () => count * 90,
      measureElement: jest.fn()
    };
  }
}));

/* Page tests exercise the maps themselves; lazy-maps.test.tsx covers the deferral. */
jest.mock("./src/components/LazyMaps", () => ({
  LazySacredMap: jest.requireActual("./src/components/SacredMap").SacredMap,
  LazyCoordinatePickerMap: jest.requireActual("./src/components/CoordinatePickerMap").CoordinatePickerMap,
}));

/* ---------- MapLibre / react-map-gl stubs (jsdom has no WebGL) ---------- */
jest.mock("react-map-gl/maplibre", () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const React = require("react") as typeof import("react");

  type Handler = (e?: unknown) => void;
  type MapProps = {
    children?: React.ReactNode;
    onLoad?: Handler;
    onClick?: Handler;
    onMouseMove?: Handler;
    onMouseLeave?: Handler;
    onMouseDown?: Handler;
    onMouseUp?: Handler;
    onTouchStart?: Handler;
    onTouchMove?: Handler;
    onTouchEnd?: Handler;
    onDragStart?: Handler;
    onZoomStart?: Handler;
  };
  type MockFeature = { properties: Record<string, unknown>; geometry: { type: string; coordinates: number[] } };

  const MapEventsContext = React.createContext<MapProps>({});

  const Map = React.forwardRef<unknown, MapProps>(function MockMap(props, ref) {
    const [divEl, setDivEl] = React.useState<HTMLDivElement | null>(null);
    const divRef = React.useRef<HTMLDivElement | null>(null);
    const [mapInstance] = React.useState<Record<string, unknown>>(() => ({
      easeTo: jest.fn(),
      flyTo: jest.fn(),
      getZoom: jest.fn(() => 7),
      setZoom: jest.fn(),
      getSource: jest.fn(() => ({ getClusterExpansionZoom: jest.fn(() => Promise.resolve(9)) })),
      getCanvas: () => divRef.current,
      getContainer: () => divRef.current,
    }));

    React.useImperativeHandle(ref, () => mapInstance, [mapInstance]);

    const { onLoad } = props;
    React.useEffect(() => {
      onLoad?.({ target: mapInstance });
    }, [onLoad, mapInstance]);

    /* Expose the map instance and handlers on the DOM node so tests can drive events. */
    React.useLayoutEffect(() => {
      divRef.current = divEl;
      if (!divEl) return;
      Object.assign(divEl, {
        __map: mapInstance,
        __onClick: props.onClick,
        __onMouseMove: props.onMouseMove,
        __onMouseLeave: props.onMouseLeave,
        __onMouseDown: props.onMouseDown,
        __onMouseUp: props.onMouseUp,
        __onTouchStart: props.onTouchStart,
        __onTouchMove: props.onTouchMove,
        __onTouchEnd: props.onTouchEnd,
        __onDragStart: props.onDragStart,
        __onZoomStart: props.onZoomStart,
      });
    });

    return React.createElement(
      MapEventsContext.Provider,
      { value: props },
      React.createElement("div", { "data-testid": "map-canvas", ref: setDivEl }, props.children),
    );
  });

  /* Renders each GeoJSON feature as a clickable element, routed through the Map's onClick. */
  const Source = ({ data, children }: { data?: unknown; children?: React.ReactNode }) => {
    const { onClick, onMouseMove } = React.useContext(MapEventsContext);
    const features =
      data && typeof data === "object" && "features" in data
        ? ((data as { features: MockFeature[] }).features ?? [])
        : [];
    return React.createElement(
      "div",
      { "data-testid": "map-source" },
      features.map((feature, i) => {
        const event = { features: [{ ...feature, layer: { id: "mock-point-layer" } }] };
        return React.createElement("div", {
          key: String(feature.properties.id ?? i),
          "data-testid": "map-feature",
          "data-id": feature.properties.id,
          onClick: () => onClick?.(event),
          onMouseEnter: () => onMouseMove?.(event),
        });
      }),
      children,
    );
  };

  const Marker = ({ latitude, longitude, children }: { latitude: number; longitude: number; children?: React.ReactNode }) =>
    React.createElement("div", { "data-testid": "map-marker", "data-lat": latitude, "data-lng": longitude }, children);

  const Popup = ({ children }: { children?: React.ReactNode }) =>
    React.createElement("div", { "data-testid": "map-popup" }, children);

  const Null = () => null;

  return {
    __esModule: true,
    default: Map,
    Map,
    Source,
    Layer: Null,
    Marker,
    Popup,
    NavigationControl: Null,
    AttributionControl: Null,
  };
});

