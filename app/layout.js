import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
});

export const metadata = {
  title: "Dr Fragrances | Smell Expensive. Stay Unforgettable.",
  description:
    "Luxury fragrances curated for those who refuse to be forgotten. Discover our exclusive collections.",
  keywords: "luxury fragrance, perfume, oud, Cape Town, Dr Fragrances",
  openGraph: {
    title: "Dr Fragrances",
    description: "Smell Expensive. Stay Unforgettable.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${montserrat.variable}`}>
        {children}
      </body>
    </html>
  );
}
