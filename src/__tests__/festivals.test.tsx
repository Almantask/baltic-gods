import userEvent from "@testing-library/user-event";
import FestivalsPage from "@/app/festivals/page";
import { festivals, getFestivalsForDeity } from "@/content/festivals";
import { deityBySlug } from "@/content/deities";
import { locationEntryById } from "@/content/locations";
import { storyBySlug } from "@/content/stories";
import { renderWithProviders } from "../testing/render-with-providers";

describe("Festivals page", () => {
  it("lists festivals grouped by season", () => {
    const { getByRole, getByText } = renderWithProviders(<FestivalsPage />);

    expect(getByRole("heading", { level: 1 })).toHaveTextContent("Metų ratas");
    expect(getByRole("heading", { name: "Žiema" })).toBeInTheDocument();
    expect(getByRole("heading", { name: "Vasara" })).toBeInTheDocument();
    expect(getByRole("heading", { name: "Ruduo" })).toBeInTheDocument();
    expect(getByText("Užgavėnės")).toBeInTheDocument();
    expect(getByText("Vėlinės")).toBeInTheDocument();
  });

  it("filters festivals by keyword", async () => {
    const user = userEvent.setup();
    const { getByPlaceholderText, getByText, queryByText } = renderWithProviders(
      <FestivalsPage />,
      { language: "en" },
    );

    await user.type(getByPlaceholderText("Midsummer, masks, ancestors..."), "fern");

    expect(getByText("Jāņi")).toBeInTheDocument();
    expect(queryByText("Užgavėnės")).not.toBeInTheDocument();
  });

  it("shows an empty state when nothing matches", async () => {
    const user = userEvent.setup();
    const { getByPlaceholderText, getByText } = renderWithProviders(<FestivalsPage />, {
      language: "en",
    });

    await user.type(getByPlaceholderText("Midsummer, masks, ancestors..."), "zzzz");

    expect(getByText("No festivals match this search.")).toBeInTheDocument();
  });
});

describe("Festival content integrity", () => {
  it("orders festivals through the year", () => {
    const orders = festivals.map((f) => f.meta.calendarOrder);
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
  });

  it.each(festivals.map((f) => [f.meta.slug, f.meta] as const))(
    "%s has trilingual fields, ≥2 references and valid links",
    (_slug, meta) => {
      for (const field of [meta.name, meta.summary, meta.date, meta.regionDetails, meta.tribe, meta.period]) {
        expect(Object.keys(field).sort()).toEqual(["en", "lt", "lv"]);
        Object.values(field).forEach((v) => expect(v.trim()).not.toBe(""));
      }
      expect(meta.references.length).toBeGreaterThanOrEqual(2);
      meta.beings.forEach((s) => expect(deityBySlug[s]).toBeDefined());
      (meta.locationIds ?? []).forEach((id) => expect(locationEntryById[id]).toBeDefined());
      (meta.storySlugs ?? []).forEach((s) => expect(storyBySlug[s]).toBeDefined());
    },
  );

  it("links festivals back from their beings", () => {
    expect(getFestivalsForDeity("janis").map((f) => f.meta.slug)).toContain("jani");
    expect(getFestivalsForDeity("veles").map((f) => f.meta.slug)).toContain("velines");
  });
});
