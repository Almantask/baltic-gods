import { StoryDetailContent } from "@/app/stories/[slug]/StoryDetailContent";
import { renderWithProviders } from "../testing/render-with-providers";

describe("Story detail page", () => {
  it("renders story content and tags", () => {
    const { getAllByText, getByText, getByRole, getByTestId } = renderWithProviders(
      <StoryDetailContent slug="thunder-oak-of-perkunas" />,
    );

    expect(getByRole("heading", { level: 1 })).toHaveTextContent(
      "Perkūno griaustinio ąžuolas",
    );
    expect(getByText("Perkūnas")).toBeInTheDocument();
    expect(getByText("Velnias")).toBeInTheDocument();
    expect(getAllByText(/Ąžuol/i).length).toBeGreaterThan(0);
    expect(getAllByText(/Aukštaitij/).length).toBeGreaterThan(0);
    expect(getByTestId("map-canvas")).toBeInTheDocument();
  });

  it("renders translated location tags when available", () => {
    const { getAllByText } = renderWithProviders(
      <StoryDetailContent slug="thunder-oak-of-perkunas" />,
      { language: "en" },
    );

    // Location names should come from translated LocationPoint data.
    expect(getAllByText(/Oak/i).length).toBeGreaterThan(0);
  });

  it("returns null for unknown slug", () => {
    const { container } = renderWithProviders(
      <StoryDetailContent slug="nonexistent" />,
    );
    expect(container.innerHTML).toBe("");
  });
});
