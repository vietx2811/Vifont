import type { Metadata } from "next";
import { Be_Vietnam_Pro, Lexend } from "next/font/google";

import { VifontProvider } from "@/components/vifont-provider";

import "./globals.css";

const bodyFont = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
});

const displayFont = Lexend({
  variable: "--font-lexend",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Vifont",
  description:
    "Desktop-first tooling for previewing Vietnamese support in unfinished fonts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-vifont-paper font-sans text-vifont-ink">
        <VifontProvider>{children}</VifontProvider>
      </body>
    </html>
  );
}
