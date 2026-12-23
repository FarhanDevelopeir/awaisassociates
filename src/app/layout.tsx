import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { MobileBar } from "@/components/layout/MobileBar";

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
      <body className="flex min-h-dvh flex-col pb-[calc(4.25rem+env(safe-area-inset-bottom))] md:pb-0">
        <a
          href="#main"
          className="btn btn-ember sr-only z-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:px-5"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFab />
        <MobileBar />
      </body>
    </html>
  );
}
