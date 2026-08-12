import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  preload: false,
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  title: "Events Night and Day - Professional Photography",
  description: "Capture the essence of your special moments. Weddings, festivals, corporate events, and graduations.",
  keywords: ["photography", "events", "weddings", "corporate events", "festival photography"],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Events Night and Day - Professional Photography",
    description: "Capture the essence of your special moments",
    type: "website",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-brand-black text-brand-white`}
      >
        {children}
      </body>
    </html>
  );
}

