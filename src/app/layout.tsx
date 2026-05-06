import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Cabinet Morel Kinésithérapie — Lyon 6e",
    template: "%s | Cabinet Morel Kinésithérapie",
  },
  description:
    "Cabinet de kinésithérapie conventionné secteur 1 à Lyon 6e. Rééducation, sport, rhumatologie. Prise de RDV en ligne.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://cabinet-morel-kine.fr",
    siteName: "Cabinet Morel Kinésithérapie",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-sans bg-cream text-forest antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
