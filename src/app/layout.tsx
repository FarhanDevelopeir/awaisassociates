import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://awaisassociates.com"),
  title: "Awais Associates | Islamabad Real Estate",
  description:
    "Buy, sell and invest in Islamabad property with Awais Associates: DHA, Bahria Town, Gulberg, Capital Smart City and CDA sectors, with documents checked before you pay.",
  openGraph: {
    siteName: "Awais Associates",
    images: [{ url: "/photos/margalla-hills.jpg", width: 2200, height: 1429 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${schibsted.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
