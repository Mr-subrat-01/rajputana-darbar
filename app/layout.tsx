import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Contact";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600", "700", "800"],
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant-garamond",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Rajputana Darbar | Monthly Tiffin Center",
  description:
    "Ghar jaisa swaad, roz ki behtar shuruaat. Homely Rajasthani thalis delivered daily — Normal ₹3500/month, Premium ₹4000/month. Call 9785605663.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorantGaramond.variable} ${jost.variable} h-full antialiased`}
      style={
        {
          "--font-marcellus": "var(--font-cinzel), serif",
          "--font-cormorant": "var(--font-cormorant-garamond), serif",
          "--font-jost": "var(--font-jost), sans-serif",
        } as React.CSSProperties
      }
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
