import { FestivalDetailContent } from "@/app/festivals/[slug]/FestivalDetailContent";
import { DeityDetailContent } from "@/app/pantheon/[slug]/DeityDetailContent";
import { renderWithProviders } from "../testing/render-with-providers";
import { deities } from "@/content/deities";
import { getFestivalsForDeity } from "@/content/festivals";

describe("Festival detail page", () => {
  it("renders the header, date and linked beings", () => {
    const { getByRole, getByText } = renderWithProviders(
      <FestivalDetailContent slug="jani" />,
      { language: "en" },
    );

    expect(getByRole("heading", { level: 1 })).toHaveTextContent("Jāņi");
    expect(getByText("Night of 23–24 June (Līgo evening and Jāņi day)")).toBeInTheDocument();
    expect(getByRole("link", { name: "Jānis" })).toHaveAttribute("href", "/pantheon/janis");
    expect(getByRole("link", { name: /Back to festivals/ })).toHaveAttribute("href", "/festivals");
  });

  it("renders in Lithuanian by default", () => {
    const { getByRole, getByText } = renderWithProviders(<FestivalDetailContent slug="velines" />);

    expect(getByRole("heading", { level: 1 })).toHaveTextContent("Vėlinės");
    expect(getByText("Šaltiniai")).toBeInTheDocument();
  });

  it("returns null for unknown slug", () => {
    const { container } = renderWithProviders(<FestivalDetailContent slug="nonexistent" />);
    expect(container.innerHTML).toBe("");
  });
});

describe("Festivals block on deity pages", () => {
  it("lists festivals that name the deity", () => {
    const { getByRole, getAllByRole } = renderWithProviders(<DeityDetailContent slug="janis" />, {
      language: "en",
    });

    expect(getByRole("heading", { name: "Festivals" })).toBeInTheDocument();
    const hrefs = getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs).toContain("/festivals/jani");
  });

  it("is absent when no festival names the deity", () => {
    const unlinked = deities.find((d) => getFestivalsForDeity(d.meta.slug).length === 0)!;
    const { queryByRole } = renderWithProviders(<DeityDetailContent slug={unlinked.meta.slug} />, {
      language: "en",
    });

    expect(queryByRole("heading", { name: "Festivals" })).not.toBeInTheDocument();
  });
});
