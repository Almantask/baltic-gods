import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { TopNav } from "@/components/TopNav";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://baltic-gods.lt"),
  title: "Baltic Gods",
  description:
    "An archival atlas of Baltic deities, sacred geography, folk tales, and field reports across Lithuania, Latvia, and Old Prussia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--sand)] antialiased">
        <Providers>
          <TopNav />
          <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-8 pt-6">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
