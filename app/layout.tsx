import type { Metadata } from "next";
import { Syne, Inter } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { BUSINESS } from "@/lib/constants";
import "./globals.css";

// Fonts. Which is display vs body is set in globals.css
const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Site-wide only. Title, description and canonical are set per page
export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.url),
  title: BUSINESS.name,
  openGraph: { siteName: BUSINESS.name, locale: "en_AU", type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable}`}
    >
      <GoogleTagManager gtmId={BUSINESS.gtmId} />
      <body className="antialiased flex flex-col min-h-screen bg-base text-pretty">
        <Navbar />
        <main className="flex-grow pt-[var(--nav-height)]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
