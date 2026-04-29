import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "uclhomes | Premium Short-Stay Apartments in Nairobi",
  description: "Discover curated luxury apartments and quiet retreats across Nairobi's most exclusive neighborhoods. Book premium stays in Kilimani, Westlands, Lavington and Kileleshwa.",
  keywords: ["Airbnb Nairobi", "luxury apartments Nairobi", "short stay Kilimani", "premium stays Westlands", "staycation Nairobi"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
