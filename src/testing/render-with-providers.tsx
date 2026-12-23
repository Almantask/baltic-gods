import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { TranslationProvider } from "@/lib/i18n";
import { DEFAULT_LANGUAGE } from "@/lib/constants";

export function renderWithProviders(ui: ReactElement, options?: { language?: "en" | "lt" | "lv" }) {
  const initialLanguage = options?.language ?? DEFAULT_LANGUAGE;
  return render(
    <TranslationProvider initialLanguage={initialLanguage}>
      {ui}
    </TranslationProvider>,
  );
}
