import {
  Cinzel,
  Cormorant_Garamond,
  Great_Vibes,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
  display: "swap",
});

const siteBaseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(siteBaseUrl),
  title: "Rohit ❤️ Sadhana | Royal Indian Wedding Invitation",
  description:
    "You're warmly invited to celebrate the wedding of Rohit & Sadhana! 09 December 2026 – Haldi, Mehndi & DJ Night | 10 December 2026 – Mantri Pooja & Wedding Ceremony.",
  keywords: [
    "Rohit and Sadhana Wedding",
    "Indian Wedding Invitation",
    "Digital Wedding Invite",
    "Haldi Mehndi DJ Night",
    "Mantri Pooja",
    "Party C Party Plot",
    "Shubh Vivah",
  ],
  authors: [{ name: "Families of Rohit & Sadhana" }],
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Rohit ❤️ Sadhana – Wedding Invitation",
    description:
      "Together with our families, we joyfully invite you to celebrate the wedding of Rohit & Sadhana. 09 December 2026 – Haldi, Mehndi & DJ Night | 10 December 2026 – Mantri Pooja & Wedding Ceremony.",
    type: "website",
    locale: "en_IN",
    siteName: "Rohit & Sadhana Wedding Invitation",
    images: [
      {
        url: "/images/og-wedding-preview.jpg",
        width: 1376,
        height: 768,
        alt: "Rohit & Sadhana Royal Indian Wedding Invitation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rohit ❤️ Sadhana – Wedding Invitation",
    description:
      "09 December 2026 – Haldi, Mehndi & DJ Night | 10 December 2026 – Mantri Pooja & Wedding Ceremony.",
    images: ["/images/og-wedding-preview.jpg"],
  },
};

export const viewport = {
  themeColor: "#34050f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${plusJakarta.variable} ${greatVibes.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
