import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Australia Physics PhD Finder - For Nepali Students",
  description: "Comprehensive guide for Nepali MSc Physics students from Tribhuvan University to find PhD programs in Australia. Explore Go8 universities, CSIRO, ARC Centres of Excellence, RTP scholarships, Australia Awards, and get AI-powered assistance.",
  keywords: ["Australia", "PhD", "Physics", "RTP", "Go8", "CSIRO", "ARC Centre", "Australian universities", "Nepal", "Tribhuvan University", "study in Australia", "IELTS", "doctoral scholarship", "Australia Awards", "ANSTO"],
  authors: [{ name: "Australia Physics PhD Finder" }],
  openGraph: {
    title: "Australia Physics PhD Finder",
    description: "Find your Physics PhD in Australia - Guide for Nepali Physics students with RTP, Go8, CSIRO, ARC Centres",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Australia Physics PhD Finder",
    description: "Find your Physics PhD in Australia - Guide for Nepali Physics students with RTP, Go8, CSIRO, ARC Centres",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  )
}
