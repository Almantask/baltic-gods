import userEvent from "@testing-library/user-event";
import FieldReportPage from "@/app/field-report/page";
import { renderWithProviders } from "../testing/render-with-providers";

describe("Field report page", () => {
  it("submits the form and shows confirmation", async () => {
    const user = userEvent.setup();
    const { getByText, getByLabelText } = renderWithProviders(
      <FieldReportPage />,
    );

    await user.type(getByLabelText(/^Vieta$/i), "Test Hollow");
    await user.type(getByLabelText(/Aprašas/i), "Quiet grove with moss.");
    await user.click(getByText(/Siųsti į archyvą/i));

    expect(getByText(/Archyvarai peržiūrės/i)).toBeInTheDocument();
  });
});
