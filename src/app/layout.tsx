import type { Metadata } from "next";
import { DM_Sans, Fustat, Instrument_Sans, Instrument_Serif, Inter, Noto_Sans, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import "./home.css";
import "./home-extra.css";
import "./home-responsive.css";
import "./homepage-refine.css";
import "./premium-story.css";
import "./conversion-pages.css";
import "./video-entry-hero.css";
import "./tiphub-announcement.css";

const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-dm" });
const headingFont = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });
const editorialFont = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-editorial" });
const schibstedFont = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted" });
const interFont = Inter({ subsets: ["latin"], variable: "--font-inter" });
const notoFont = Noto_Sans({ subsets: ["latin"], variable: "--font-noto" });
const fustatFont = Fustat({ subsets: ["latin"], variable: "--font-fustat" });

export const metadata: Metadata = {
  title: { default: "TriaRoute | AI care navigation", template: "%s | TriaRoute" },
  description: "AI triage, routing and care navigation for European healthcare systems.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${bodyFont.variable} ${headingFont.variable} ${editorialFont.variable} ${schibstedFont.variable} ${interFont.variable} ${notoFont.variable} ${fustatFont.variable}`}><body>{children}</body></html>;
}
