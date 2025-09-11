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
  title: "Campus Muscle",
  description: "Student Owned & Operated junk removal and moving help serving Columbus + suburbs. Affordable, dependable, ready when you are. Call 330-432-4056 for a free quote.",
  keywords: "junk removal, moving help, Columbus, student owned, hauling, moving services, space cleanouts",
  openGraph: {
    title: "Campus Muscle — Junk Removal & Moving in Columbus",
    description: "Student Owned & Operated junk removal and moving help serving Columbus + suburbs. Affordable, dependable, ready when you are.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Campus Muscle — Junk Removal & Moving in Columbus",
    description: "Student Owned & Operated junk removal and moving help serving Columbus + suburbs. Affordable, dependable, ready when you are.",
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
