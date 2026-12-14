import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, EB_Garamond, Jost } from "next/font/google";
import { Providers } from "@/components/Providers";
import { site } from "@/lib/site";
import "./globals.css";

const display = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: "swap",
});

const serif = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-garamond",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jost",
  display: "swap",
});

const description =
  "Ristorante in Via Monte Napoleone, Milano. Risotto alla milanese con i pistilli, cotoletta, 28 coperti. Cena dal martedì al sabato, pranzo la domenica.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Zafferano Milano · Ristorante in Via Monte Napoleone",
  description,
  openGraph: {
    title: "Zafferano Milano",
    description,
    locale: "it_IT",
    alternateLocale: ["en_GB"],
    type: "website",
    images: ["/images/dish.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#101813",
  colorScheme: "dark",
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  servesCuisine: "Milanese",
  priceRange: "€€€",
  telephone: site.phoneDisplay,
  email: site.email,
  acceptsReservations: true,
  menu: "/api/menu",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.addressLines[0],
    postalCode: "20121",
    addressLocality: "Milano",
    addressCountry: "IT",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "19:00",
      closes: "23:30",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "12:30", closes: "15:00" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it" className={`${display.variable} ${serif.variable} ${sans.variable} scroll-smooth`}>
      <body className="bg-ink font-serif text-ivory antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd).replace(/</g, "\\u003c") }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
