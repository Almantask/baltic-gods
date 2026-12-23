import { LocationDetailContent } from "@/app/locations/[id]/LocationDetailContent";
import { locationMetas } from "@/content/locations";
import { getLocationDetail } from "@/lib/page-data";
import { renderWithProviders } from "../testing/render-with-providers";

describe("Location detail content", () => {
  it("renders location information and significance", () => {
    const target = locationMetas[0];
    const { getAllByText, getByRole, getByText } = renderWithProviders(
      <LocationDetailContent {...getLocationDetail(target.id)!} />,
    );

    expect(getByRole("heading", { name: target.name.lt })).toBeInTheDocument();
    expect(getAllByText(target.significance.lt).length).toBeGreaterThan(0);
    expect(getByText(/Lauko užrašai/i)).toBeInTheDocument();
    expect(getByText(/Žemėlapio peržiūra/i)).toBeInTheDocument();
  });

  it("translates site type label", () => {
    const target = locationMetas.find((meta) => meta.siteType === "Sacred hilltops") ?? locationMetas[0];
    const { getAllByText } = renderWithProviders(
      <LocationDetailContent {...getLocationDetail(target.id)!} />,
      { language: "en" },
    );

    expect(getAllByText(target.siteType).length).toBeGreaterThan(0);
  });

  it("has no page data for an unknown location id", () => {
    expect(getLocationDetail("unknown-location")).toBeUndefined();
  });
});
