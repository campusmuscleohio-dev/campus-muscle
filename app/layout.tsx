import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.campus-muscle.com'), // Update with your actual domain
  title: {
    default: "Campus Muscle — Affordable Junk Removal & Moving Help in Columbus, OH",
    template: "%s | Campus Muscle"
  },
  description: "Student Owned & Operated junk removal and moving help serving Columbus + suburbs. Affordable, dependable, ready when you are. Call 614-500-3420 for a free quote.",
  keywords: [
    "junk removal Columbus",
    "moving help Columbus OH",
    "student junk removal",
    "affordable hauling Columbus",
    "moving services Columbus",
    "space cleanouts Columbus",
    "furniture removal Columbus",
    "dorm cleanout",
    "apartment move Columbus"
  ],
  authors: [{ name: "Campus Muscle" }],
  creator: "Campus Muscle",
  publisher: "Campus Muscle",
  formatDetection: {
    telephone: true,
  },
  openGraph: {
    title: "Campus Muscle — Affordable Junk Removal & Moving Help in Columbus, OH",
    description: "Student Owned & Operated junk removal and moving help serving Columbus + suburbs. Affordable, dependable, ready when you are.",
    url: "https://www.campus-muscle.com",
    siteName: "Campus Muscle",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg", // Create this 1200x630px image
        width: 1200,
        height: 630,
        alt: "Campus Muscle - Junk Removal & Moving Services in Columbus"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Campus Muscle — Affordable Junk Removal & Moving Help in Columbus, OH",
    description: "Student Owned & Operated junk removal and moving help serving Columbus + suburbs. Affordable, dependable, ready when you are.",
    images: ["/og-image.jpg"], // Same image as OpenGraph
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add these after claiming your sites
    // google: 'your-google-verification-code',
    // bing: 'your-bing-verification-code',
  },
  alternates: {
    canonical: "https://www.campus-muscle.com",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#FFF6EE] text-[#000E0D]`}
      >
        {children}
      </body>
    </html>
  );
}
