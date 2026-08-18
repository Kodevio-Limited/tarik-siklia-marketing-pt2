import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rince — On-Demand Car Wash & Auto Detailing | Book in 3 Clicks",
  description:
    "Book a professional doorstep car wash in just 3 clicks with Rince. We come to you, wherever you are. Enjoy transparent pricing, flexible packages, and real-time provider tracking.",
  keywords: [
    "Rince",
    "On-demand car wash",
    "Doorstep car wash",
    "Mobile car detailing",
    "Car wash app",
    "Car cleaning service",
    "Book car wash online",
    "Rince app",
  ],
  authors: [{ name: "Rince Inc." }],
  creator: "Rince",
  publisher: "Rince",
  metadataBase: new URL("https://rince.app"),
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "Rince — On-Demand Car Wash in Just 3 Clicks",
    description:
      "Book your car wash in just 3 clicks. We come to you, wherever you are. Doorstep service, smart pricing & real-time tracking.",
    url: "https://rince.app",
    siteName: "Rince",
    images: [
      {
        url: "/images/hero/mockup.png",
        width: 1200,
        height: 630,
        alt: "Rince On-Demand Car Wash App Interfaces",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rince — On-Demand Car Wash & Auto Detailing App",
    description:
      "Book your car wash in just 3 clicks. We come to you, wherever you are.",
    images: ["/images/hero/mockup.png"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}