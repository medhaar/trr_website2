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

// app/layout.js
import "./globals.css";
import SiteHeader from "../components/SiteHeader";// adjust if path differs

export const metadata = {
  title: "The Rupee Review",
  description: "Clarity in a noisy financial world.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-pink-50 text-gray-900">
        <SiteHeader />
        <main>{children}</main>
      </body>
    </html>
  );
}

