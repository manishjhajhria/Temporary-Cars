import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "TC — Self-Drive Car Rentals in India",
    template: "%s | TC",
  },
  description:
    "Rent self-drive cars from verified owners in your city. Available in Delhi, Mumbai, Bangalore, and 10+ cities across India.",
  keywords: [
    "car rental",
    "self-drive",
    "rent a car",
    "India",
    "Delhi",
    "Mumbai",
    "Bangalore",
  ],
  authors: [{ name: "TC" }],
  openGraph: {
    title: "TC — Self-Drive Car Rentals in India",
    description:
      "Rent self-drive cars from verified owners in your city.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`} suppressHydrationWarning>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
