import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Playfair_Display } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Zafferano Milano",
  description: "Ristorante fine dining in Via Monte Napoleone, Milano.",
  openGraph: {
    title: "Zafferano Milano",
    description: "Ristorante fine dining in Via Monte Napoleone, Milano.",
    locale: "it_IT",
    type: "website",
    images: ["/images/background.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it" className={`${display.variable} ${serif.variable} scroll-smooth`}>
      <body className="bg-ink font-serif text-gold antialiased">
        <a
          href="#contenuto"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
        >
          Vai al contenuto
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
