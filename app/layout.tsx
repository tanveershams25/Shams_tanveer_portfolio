import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import BackgroundField from "@/components/BackgroundField";
import "./globals.css";

// Display face — geometric, technical, used with restraint (headings only)
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

// Body face — quiet, highly legible
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

// Utility/data face — used for stats, badges, code-like labels (RTL/VLSI section)
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shams Tanveer — Electronics & Instrumentation Engineer",
  description:
    "Shams Tanveer — Electronics & Instrumentation Engineer building at the intersection of Hardware, Software & Intelligent Systems.",
  // TODO: swap this Vercel placeholder for your real custom domain once you
  // set one up (e.g. https://shamstanveer.com), or leave as-is if you're
  // staying on the vercel.app default. Update to match your actual project
  // URL from the Vercel dashboard after first deploy.
  metadataBase: new URL("https://shams-tanveer-portfolio.vercel.app"),
  openGraph: {
    title: "Shams Tanveer — Electronics & Instrumentation Engineer",
    description:
      "Building at the intersection of Hardware, Software & Intelligent Systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <BackgroundField />
        {children}
      </body>
    </html>
  );
}
