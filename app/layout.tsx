import type { Metadata, Viewport } from "next";
import { IM_Fell_English_SC, Rubik, Rubik_Vinyl, Urbanist } from "next/font/google";
import { WhatsApp } from "./components/Icons";
import ImageGuard from "./components/ImageGuard";
import TagManager from "./components/TagManager";
import { profile } from "./data";
import "./globals.css";

const body = Urbanist({ subsets: ["latin"], variable: "--font-body" });
const label = Rubik({ subsets: ["latin"], variable: "--font-label" });
const serif = IM_Fell_English_SC({ subsets: ["latin"], weight: "400", variable: "--font-serif" });
const accent = Rubik_Vinyl({ subsets: ["latin"], weight: "400", variable: "--font-accent" });

const title = "Syarifah Radzi | Web & Mobile App Developer";
const description =
  "Portfolio of Syarifah Radzi, a web and mobile app developer in Kuala Lumpur. Websites, landing pages and app prototypes built with WordPress, Next.js and Flutter.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio.norsyarifah.my"),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_MY" },
};

export const viewport: Viewport = { themeColor: "#0b0809" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${label.variable} ${serif.variable} ${accent.variable}`}>
      <body>
        <TagManager />
        {children}
        <ImageGuard />
        <a className="float" href={profile.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <WhatsApp />
        </a>
      </body>
    </html>
  );
}
