import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en" className="h-full antialiased">
      <body
        className="min-h-full flex flex-col bg-cream text-ink"
        style={
          {
            "--font-marcellus":
              "'Optima', 'Trebuchet MS', 'Segoe UI', Georgia, serif",
            "--font-cormorant":
              "Georgia, 'Iowan Old Style', 'Times New Roman', serif",
            "--font-jost":
              "'Century Gothic', 'Futura', 'Trebuchet MS', 'Segoe UI', sans-serif",
          } as React.CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}
