import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  title: "FARDEEN — Fintech Backend Systems Engineer",
  description:
    "Backend systems engineer specializing in high-performance APIs, event-driven ledgers, payment integrations, and secure microservices. 2+ years of production experience.",
  keywords: [
    "fintech engineer",
    "backend engineer",
    "Node.js developer",
    "payment gateway integration",
    "double-entry ledger",
    "AWS security",
    "API development",
    "system design",
    "Qatar",
    "Dubai",
    "Remote",
  ],
  openGraph: {
    title: "FARDEEN — Fintech Backend Systems Engineer",
    description:
      "Backend systems engineer specializing in high-performance APIs, event-driven ledgers, payment integrations, and secure microservices.",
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
        className={`${plusJakarta.variable} ${dmMono.variable} font-mono text-text-primary antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
