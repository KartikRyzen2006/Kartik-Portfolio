import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"

import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kartik Sonar - Blockchain Developer",
  description: "A self-taught Blockchain Developer with internship experience, crafting decentralized applications that prioritize security, transparency, and long-term value.",
  keywords: [
    "Kartik Sonar",
    "Blockchain Developer",
    "Solidity Developer",
    "Full Stack Developer",
    "Web3 Developer",
    "Ethereum",
    "Smart Contracts",
    "Internship Studio AWS Intern",
    "Portfolio",
  ],
  authors: [{ name: "Kartik Sonar" }],
  creator: "Kartik Sonar",
  publisher: "Kartik Sonar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ibiimemon.com",
    title: "Kartik Sonar - Blockchain Developer",
    description: "A passionate Blockchain Developer building secure and scalable decentralized systems.",
    siteName: "Kartik Sonar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kartik Sonar - Blockchain Developer",
    description: "A passionate Blockchain Developer and AWS Intern at Internship Studio.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://ibiimemon.com" />
      </head>
      <body
        className={`${poppins.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
