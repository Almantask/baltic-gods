import userEvent from "@testing-library/user-event";
import { within } from "@testing-library/react";
import { DeityDetailContent } from "@/app/pantheon/[slug]/DeityDetailContent";
import { deities, deityBySlug } from "@/content/deities";
import { findLocationPoint } from "@/content/locations";
import { getDeityDetail } from "@/lib/page-data";
import { renderWithProviders } from "../testing/render-with-providers";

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

const originalConsoleError = console.error;
beforeAll(() => {
  console.error = (...args: unknown[]) => {
    if (typeof args[0] === 'string' && args[0].includes('not wrapped in act')) return;
    originalConsoleError(...args);
  };
});
afterAll(() => {
  console.error = originalConsoleError;
});

describe("Deity detail page", () => {
  it("renders lore and highlights passed location", () => {
    const { getByRole, getByText } = renderWithProviders(
      <DeityDetailContent {...getDeityDetail("perkunas")!} />,
    );

    expect(getByRole("heading", { name: /Perkūnas/ })).toBeInTheDocument();
    expect(getByText(/Padavimai/)).toBeInTheDocument();
  });

  it("renders each deity without errors", () => {
    for (const entry of deities) {
      const { getByRole, unmount } = renderWithProviders(
        <DeityDetailContent {...getDeityDetail(entry.meta.slug)!} />,
      );
      expect(getByRole("heading", { level: 1 })).toHaveTextContent(entry.meta.name);
      unmount();
    }
  });

  it("has no page data for an unknown slug", () => {
    expect(getDeityDetail("unknown-deity")).toBeUndefined();
  });

  it("displays domain and alt names", () => {
    const { getAllByText } = renderWithProviders(
      <DeityDetailContent {...getDeityDetail("perkunas")!} />,
    );
    expect(getAllByText("Dievas").length).toBeGreaterThan(0);
  });

  it("highlights first location by default", () => {
    const entry = deityBySlug["perkunas"];
    const firstLocation = findLocationPoint(entry.meta.locations[0].id, "lt", entry.meta.locations[0])!;
    const { getAllByText } = renderWithProviders(
      <DeityDetailContent {...getDeityDetail("perkunas")!} />,
    );
    expect(getAllByText(firstLocation.name).length).toBeGreaterThan(0);
  });

  it("focuses on a category when clicking a legend category", async () => {
    const user = userEvent.setup();
    const entry = deityBySlug["perkunas"];
    const localizedLocations = entry.meta.locations.map(
      (loc) => findLocationPoint(loc.id, "lt", loc)!,
    );
    const { getByRole, getByText } = renderWithProviders(
      <DeityDetailContent {...getDeityDetail("perkunas")!} />,
    );

    // Both locations should be visible initially
    for (const loc of localizedLocations) {
      expect(getByText(loc.name)).toBeInTheDocument();
    }

    // Find the "Šventieji miškeliai" (Sacred groves) legend button and click it to focus on that category alone
    const legendButton = getByRole("button", { name: /Šventieji miškeliai/i, pressed: true });
    expect(legendButton).toHaveAttribute("aria-pressed", "true");
    await user.click(legendButton);

    // Sacred groves location should be visible in Points of Interest
    const sacredGroveLoc = localizedLocations.find(
      (l) => l.siteType === "Sacred groves",
    )!;
    const aside = getByRole("complementary");
    expect(within(aside).getByText(sacredGroveLoc.name)).toBeInTheDocument();

    // The other location (non-Sacred groves) should now be hidden
    const otherLoc = localizedLocations.find(
      (l) => l.siteType !== "Sacred groves",
    )!;
    expect(within(aside).queryByText(otherLoc.name)).toBeNull();

    // Re-click "Šventieji miškeliai" to reset/unfocus back to all categories
    await user.click(legendButton);
    expect(legendButton).toHaveAttribute("aria-pressed", "true");
    expect(within(aside).getByText(sacredGroveLoc.name)).toBeInTheDocument();
    expect(within(aside).getByText(otherLoc.name)).toBeInTheDocument();
  });
});
