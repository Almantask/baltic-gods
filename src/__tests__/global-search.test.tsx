import { fireEvent } from "@testing-library/react";
import { GlobalSearchModal } from "@/components/GlobalSearchModal";
import { getSearchIndex } from "@/lib/page-data";
import { renderWithProviders } from "../testing/render-with-providers";

const respondWith = (response: Partial<Response>) => {
  globalThis.fetch = jest.fn().mockResolvedValue(response);
};

describe("Global search", () => {
  it("reports a failed index, then finds every kind of entry once it loads", async () => {
    respondWith({ ok: false, status: 503 });
    const failed = renderWithProviders(<GlobalSearchModal open onClose={jest.fn()} />);
    fireEvent.change(failed.getByRole("searchbox"), { target: { value: "a" } });
    expect(await failed.findByText(/Paieška šiuo metu neveikia/)).toBeInTheDocument();
    failed.unmount();

    respondWith({ ok: true, json: async () => JSON.parse(JSON.stringify(getSearchIndex())) });
    const { getByRole, findByRole } = renderWithProviders(
      <GlobalSearchModal open onClose={jest.fn()} />,
    );
    const input = getByRole("searchbox");
    const expectLink = async (query: string, name: RegExp, href: string) => {
      fireEvent.change(input, { target: { value: query } });
      expect(await findByRole("link", { name })).toHaveAttribute("href", href);
    };

    await expectLink("Perkūnas", /^Perkūnas Dangaus/, "/pantheon/perkunas");
    await expectLink("smuikininkas", /Velnias ir smuikininkas/, "/stories/velnias-and-the-fiddler");
    await expectLink("Užgavėnės", /Užgavėnės/, "/festivals/uzgavenes");
    await expectLink("Aukštaitijos Griaustinio", /Ąžuolai/, "/locations/aukstaitija-oaks");
  });
});
