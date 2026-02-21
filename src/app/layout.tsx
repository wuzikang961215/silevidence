import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://silevidence.com.au"),
  title: "Evidence AI — Audit-Ready Documentation for NDIS SIL Providers",
  description:
    "Transform messy shift notes into audit-ready evidence for NDIS SIL compliance. Automatic incident flagging, Practice Standards mapping, and risk analysis. Built in Sydney for Australian providers.",
  openGraph: {
    title: "Evidence AI — Audit-Ready Documentation for NDIS SIL Providers",
    description:
      "Transform messy shift notes into audit-ready evidence for NDIS SIL compliance. Automatic incident flagging, Practice Standards mapping, and risk analysis.",
    url: "https://silevidence.com.au",
    siteName: "Evidence AI",
    images: ["/screenshots/screenshot-narrative.png"],
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Evidence AI — Audit-Ready Documentation for NDIS SIL Providers",
    description:
      "Transform messy shift notes into audit-ready evidence for NDIS SIL compliance.",
    images: ["/screenshots/screenshot-narrative.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
