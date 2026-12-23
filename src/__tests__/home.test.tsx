import Home from "@/app/page";
import { renderWithProviders } from "../testing/render-with-providers";

describe("Home page", () => {
  it("renders hero and featured deities in Lithuanian by default", () => {
    const { getByText, getAllByText } = renderWithProviders(<Home />);

    expect(document.documentElement.lang).toBe("lt");
    expect(getByText(/Baltų etosas/i)).toBeInTheDocument();
    expect(getByText(/Pažymėtos dievybės/i)).toBeInTheDocument();
    expect(getByText(/Peržiūrėti panteoną/i)).toBeInTheDocument();
    expect(getAllByText(/Perkūnas/).length).toBeGreaterThan(0);
    expect(getAllByText(/Laima/).length).toBeGreaterThan(0);
  });
});
