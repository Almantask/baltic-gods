import userEvent from "@testing-library/user-event";
import PantheonPage from "@/app/pantheon/page";
import { renderWithProviders } from "../testing/render-with-providers";

describe("Pantheon page", () => {
  it("shows editorial layout and filters by domain", async () => {
    const user = userEvent.setup();
    const { getByText, getAllByText, getByRole } = renderWithProviders(<PantheonPage />);

    expect(getAllByText(/Medinė/).length).toBeGreaterThan(0);
    expect(getAllByText(/Panteonas/i).length).toBeGreaterThan(0);

    await user.click(getByRole("button", { name: "Dievas" }));
    expect(getAllByText(/Bangpūtys/).length).toBeGreaterThan(0);
  }, 30000); // renders every deity card, so it needs more than the 5 s default
});
