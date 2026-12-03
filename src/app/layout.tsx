import type { Metadata, Viewport } from "next";
import { Lexend, Syne } from "next/font/google";
import { SITE_URL, profile } from "@/data/portfolio";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const display = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const sans = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  display: "swap",
});

const title = "Franklin Nkwocha | Software and AI Engineer";
const description =
  "Software and AI engineer in Lagos, Nigeria. Backend and cloud systems on GCP and Azure, payments, migrations, and production AI: tool-calling agents, RAG and model failover.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  authors: [{ name: profile.name, url: SITE_URL }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title,
    description,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b1f33" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
