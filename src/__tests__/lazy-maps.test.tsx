import { act } from "@testing-library/react";
import { getMapLocations } from "@/lib/page-data";
import { toLocationPoint } from "@/lib/location-point";
import { renderWithProviders } from "../testing/render-with-providers";

const { LazySacredMap } =
  jest.requireActual<typeof import("@/components/LazyMaps")>("../components/LazyMaps");

describe("LazySacredMap", () => {
  it("loads the map only once its place comes near the viewport", async () => {
    let approach: () => void = () => undefined;
    globalThis.IntersectionObserver = jest.fn((onChange: IntersectionObserverCallback) => {
      approach = () =>
        onChange([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
      return { observe: jest.fn(), disconnect: jest.fn() };
    }) as unknown as typeof IntersectionObserver;

    const locations = getMapLocations().slice(0, 2).map((location) => toLocationPoint(location, "lt"));
    const { getByText, queryByTestId, findByTestId } = renderWithProviders(
      <LazySacredMap locations={locations} />,
    );

    expect(getByText("Loading map…")).toBeInTheDocument();
    expect(queryByTestId("map-canvas")).not.toBeInTheDocument();

    act(() => approach());
    expect(await findByTestId("map-canvas")).toBeInTheDocument();
  });
});
