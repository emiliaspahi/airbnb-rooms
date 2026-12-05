import type { Metadata } from "next";
import { Alegreya, Inter } from "next/font/google";
import "./assets/styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "photoswipe/dist/photoswipe.css";

const serif = Alegreya({
  variable: "--font-serif",
  subsets: ["latin", "greek"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "greek"],
});

export const metadata: Metadata = {
  title: "Villa B&B",
  keywords: "airbnb, rooms, saronida, view",
  description: "Stays in Saronida, Greece",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
