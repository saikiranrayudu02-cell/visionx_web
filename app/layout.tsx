import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";
import { FloatingWidget } from "@/components/contact/floating-widget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VisionX Technologies | Premium Website & Web App Development",
  description: "VisionX Technologies builds premium websites, e-commerce stores and custom web applications for businesses, startups and entrepreneurs.",
  metadataBase: new URL("https://visionx.tech"),
  openGraph: {
    title: "VisionX Technologies",
    description: "VisionX Technologies builds premium websites, e-commerce stores and custom web applications for businesses, startups and entrepreneurs.",
    url: "https://visionx.tech",
    siteName: "VisionX Technologies",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "VisionX Technologies",
    description: "VisionX Technologies builds premium websites, e-commerce stores and custom web applications for businesses, startups and entrepreneurs.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col bg-background text-foreground overflow-x-hidden w-full">
        <Navbar />
        <main className="grow pb-20 md:pb-0 overflow-x-hidden w-full">
          {children}
        </main>
        <Footer />
        <FloatingWidget />
      </body>
    </html>
  );
}
