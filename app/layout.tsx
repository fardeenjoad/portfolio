import type { Metadata } from "next";
import { Syne, DM_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  title: "FARDEEN — Backend Engineer",
  description:
    "Self-taught backend engineer from Rajasthan, India. 2 years building APIs, microservices, and LLM-powered systems. Targeting Gulf & international roles.",
  keywords: [
    "backend engineer",
    "Node.js developer",
    "AWS",
    "LLM engineer",
    "API developer",
    "system design",
    "Qatar",
    "Dubai",
    "India",
  ],
  openGraph: {
    title: "FARDEEN — Backend Engineer",
    description:
      "Self-taught backend engineer from India with 2 years of experience building APIs, microservices, and LLM-powered systems.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${syne.variable} ${dmMono.variable} font-mono text-text-primary antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
