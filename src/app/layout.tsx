import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "MERCAVELLE | Bespoke Digital Transition",
    template: "%s | MERCAVELLE",
  },
  description: "High-end digital transformation agency specializing in Marketplace Mastery and Bespoke Architecture. Elevating business scaling to a luxury standard.",
  openGraph: {
    title: "MERCAVELLE",
    description: "Bespoke Digital Transition & Scaling",
    url: "https://mercavelle.com",
    siteName: "MERCAVELLE",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MERCAVELLE",
    description: "Bespoke Digital Transition & Scaling",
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
      className={`${playfair.variable} ${montserrat.variable} h-full antialiased scroll-smooth`}
    >
      <body className="bg-background text-foreground font-sans selection:bg-accent selection:text-background">
        <SmoothScroll>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
