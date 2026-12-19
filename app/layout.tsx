import type { Metadata } from "next";
import { Manrope, Noto_Sans_Devanagari } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Navbar } from "@/components/layout/Navbar";
import { IntroSplash } from "@/components/layout/IntroSplash";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-deva", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Shivsagar Tours & Travels, Pune", template: "%s | Shivsagar Tours & Travels" },
  description: "Domestic and international tour packages from Pune, including Char Dham Yatra and Nepal.",
  openGraph: { type: "website", locale: "en_IN", siteName: "Shivsagar Tours & Travels" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${deva.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.dataset.intro=sessionStorage.getItem("intro")?"seen":"playing"}catch(e){document.documentElement.dataset.intro="playing"}`,
          }}
        />
        <noscript><style>{`.intro-splash{display:none!important}`}</style></noscript>
      </head>
      <body>
        <IntroSplash />
        <LanguageProvider>
        <div className="site-shell">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-3">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
