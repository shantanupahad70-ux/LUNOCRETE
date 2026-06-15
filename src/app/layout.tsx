import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, DM_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MoonCursor from "@/components/ui/MoonCursor";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Lunocrete LLP — Crafted on Earth. Designed for Space.",
    template: "%s | Lunocrete LLP",
  },
  description:
    "Premium architectural concrete surfaces, terrazzo tiles and precast elements. Concrete surfaces engineered for strength and crafted for visual expression.",
  keywords: [
    "architectural concrete tiles",
    "designer concrete tiles",
    "premium terrazzo tiles",
    "cement terrazzo slabs",
    "epoxy terrazzo",
    "precast concrete products",
    "decorative concrete surfaces",
    "concrete wall cladding",
    "concrete stair treads",
    "architectural concrete furniture",
    "custom concrete tiles",
    "premium concrete finishes",
    "concrete tiles India",
  ],
  metadataBase: new URL("https://lunocrete.com"),
  authors: [{ name: "Lunocrete LLP" }],
  creator: "Lunocrete LLP",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://lunocrete.com",
    siteName: "Lunocrete LLP",
    title: "Lunocrete LLP — Crafted on Earth. Designed for Space.",
    description:
      "Premium architectural concrete surfaces, terrazzo tiles and precast elements for architects, designers and premium projects.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Lunocrete LLP — Architectural Concrete Surfaces",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lunocrete LLP — Crafted on Earth. Designed for Space.",
    description: "Premium architectural concrete and terrazzo surfaces.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${barlowCondensed.variable} ${dmMono.variable}`}
      style={{ scrollBehavior: "smooth" }}
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#080808" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-[#F5F3EE] text-[#1A1816] antialiased overflow-x-hidden">
        <MoonCursor />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
