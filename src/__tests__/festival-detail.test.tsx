import { FestivalDetailContent } from "@/app/festivals/[slug]/FestivalDetailContent";
import { DeityDetailContent } from "@/app/pantheon/[slug]/DeityDetailContent";
import { renderWithProviders } from "../testing/render-with-providers";
import { getDeityDetail, getFestivalDetail } from "@/lib/page-data";
import { deities } from "@/content/deities";
import { getFestivalsForDeity } from "@/content/festivals";

describe("Festival detail page", () => {
  it("renders the header, date and linked beings", () => {
    const { getByRole, getByText } = renderWithProviders(
      <FestivalDetailContent {...getFestivalDetail("jani")!} />,
      { language: "en" },
    );

    expect(getByRole("heading", { level: 1 })).toHaveTextContent("Jāņi");
    expect(getByText("Night of 23–24 June (Līgo evening and Jāņi day)")).toBeInTheDocument();
    expect(getByRole("link", { name: "Jānis" })).toHaveAttribute("href", "/pantheon/janis");
    expect(getByRole("link", { name: /Back to festivals/ })).toHaveAttribute("href", "/festivals");
  });

  it("renders in Lithuanian by default", () => {
    const { getByRole, getByText } = renderWithProviders(
      <FestivalDetailContent {...getFestivalDetail("velines")!} />,
    );

    expect(getByRole("heading", { level: 1 })).toHaveTextContent("Vėlinės");
    expect(getByText("Šaltiniai")).toBeInTheDocument();
  });

  it("has no page data for an unknown slug", () => {
    expect(getFestivalDetail("nonexistent")).toBeUndefined();
  });
});

describe("Festivals block on deity pages", () => {
  it("lists festivals that name the deity", () => {
    const { getByRole, getAllByRole } = renderWithProviders(<DeityDetailContent {...getDeityDetail("janis")!} />, {
      language: "en",
    });

    expect(getByRole("heading", { name: "Festivals" })).toBeInTheDocument();
    const hrefs = getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs).toContain("/festivals/jani");
  });

  it("is absent when no festival names the deity", () => {
    const unlinked = deities.find((d) => getFestivalsForDeity(d.meta.slug).length === 0)!;
    const { queryByRole } = renderWithProviders(<DeityDetailContent {...getDeityDetail(unlinked.meta.slug)!} />, {
      language: "en",
    });

    expect(queryByRole("heading", { name: "Festivals" })).not.toBeInTheDocument();
  });
});
