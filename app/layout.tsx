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

import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.runtimeservices.online"),
  title: "Runtime Services | We Build Digital Excellence for Modern Businesses",
  description:
    "Runtime Services is a leading digital agency creating custom development solutions, clean UX/UI designs, and high-performance software engineering for modern businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>
        <SmoothScrollProvider>
          {children}
          <Footer />
        </SmoothScrollProvider>
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
