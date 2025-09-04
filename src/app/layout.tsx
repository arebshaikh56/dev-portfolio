import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Providers } from "./provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevCollective | Portfolio",
  description: "A collective of developers showcasing talent and services",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased 
        bg-white text-black dark:bg-black dark:text-white
        scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 
        dark:scrollbar-thumb-gray-600 dark:scrollbar-track-gray-900`}
      >
        <Providers>
          <Navbar />
          <main className="min-h-screen container mx-auto px-6 py-8">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
