import userEvent from "@testing-library/user-event";
import StoriesPage from "@/app/stories/page";
import { renderWithProviders } from "../testing/render-with-providers";

describe("Stories page", () => {
  it("shows stories listing with title and story cards", () => {
    const { getByText } = renderWithProviders(<StoriesPage />);

    expect(getByText("Legendos ir pasakojimai")).toBeInTheDocument();
    expect(getByText("Perkūno griaustinio ąžuolas")).toBeInTheDocument();
    expect(getByText("Laimos audimas")).toBeInTheDocument();
  });

  it("filters stories by keyword search", async () => {
    const user = userEvent.setup();
    const { getByText, queryByText, getByPlaceholderText } =
      renderWithProviders(<StoriesPage />);

    expect(getByText("Perkūno griaustinio ąžuolas")).toBeInTheDocument();
    expect(getByText("Velnias ir smuikininkas")).toBeInTheDocument();

    const input = getByPlaceholderText("Audra, gintaras, likimas...");
    await user.type(input, "smuikininkas");

    expect(getByText("Velnias ir smuikininkas")).toBeInTheDocument();
    expect(queryByText("Perkūno griaustinio ąžuolas")).not.toBeInTheDocument();
  });

  it("shows being and location tags on story cards", () => {
    const { getAllByText, getByText } = renderWithProviders(<StoriesPage />);

    expect(getAllByText("Perkūnas").length).toBeGreaterThan(0);
    expect(getByText("Šventosios ąžuolų šventovė")).toBeInTheDocument();
  });
});
