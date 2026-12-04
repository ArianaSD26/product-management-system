import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "INVENTORY",
  description: "Product Management System",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
          <main className="content">{children}</main>

          <nav className="bottomNav">
            <Link href="/">
              <span>⌂</span>
              Home
            </Link>

            <Link href="/addProduct">
              <span>+</span>
              Add Product
            </Link>

            <Link href="/productsList">
              <span>○</span>
              Products
            </Link>
          </nav>
      </body>
    </html>
  );
}
