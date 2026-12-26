import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ResortProvider } from "@/context/ResortContext";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AURELIS RESORT & SPA | Beyond the Horizon. Within Your World.",
  description:
    "An ultra-luxury coastal architectural sanctuary where travertine minimalism meets turquoise waters, overwater residences, private yachting, and hydro-thermal wellness.",
  keywords: [
    "Aurelis Resort & Spa",
    "Ultra-luxury coastal resort",
    "Overwater private residences",
    "Architectural sanctuary",
    "Luxury hospitality",
  ],
  openGraph: {
    title: "AURELIS RESORT & SPA — Beyond the Horizon. Within Your World.",
    description:
      "Discover a world where extraordinary architecture meets the untouched beauty of nature.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#091B26",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#F7F3EB] text-[#1C1F22] font-sans selection:bg-[#C6A870]/30 selection:text-[#091B26] overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#091B26] focus:text-[#F7F3EB] focus:px-5 focus:py-3 focus:text-xs focus:tracking-[0.2em] focus:uppercase focus:outline-none focus:ring-2 focus:ring-[#C6A870]"
        >
          Skip to main content
        </a>
        <ResortProvider>{children}</ResortProvider>
      </body>
    </html>
  );
}
