import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { TopNav } from "@/components/TopNav";
import { Footer } from "@/components/Footer";
import { DEFAULT_LANGUAGE } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL("https://baltic-gods.lt"),
  title: "Baltic Gods",
  description:
    "Archyvinis baltų dievybių, šventosios geografijos, tautosakos ir lauko įrašų atlasas Lietuvoje, Latvijoje ir Senojoje Prūsijoje.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={DEFAULT_LANGUAGE}>
      <body className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--sand)] antialiased">
        <Providers>
          <TopNav />
          <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-8 pt-6 has-[[data-full-bleed]]:max-w-none has-[[data-full-bleed]]:p-0">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
