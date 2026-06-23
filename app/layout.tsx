import type { Metadata } from "next";
import { Geist } from "next/font/google";

import "./globals.css";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import ScrollProgress from "../components/scrollprogress";
import CursorGlow from "../components/cursorglow";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Bake Nest | Premium Cakes in Delhi NCR",
    template: "%s | Bake Nest",
  },

  description:
    "Order premium cakes, birthday cakes, anniversary cakes, wedding cakes and custom designer cakes across Delhi NCR.",

  keywords: [
    "Bake Nest",
    "Bakery Delhi",
    "Cakes Delhi NCR",
    "Birthday Cakes",
    "Custom Cakes",
    "Wedding Cakes",
    "Designer Cakes",
    "Online Cake Delivery",
    "Bakery Near Me",
  ],

  authors: [
    {
      name: "Bake Nest",
    },
  ],

  creator: "Bake Nest",

  openGraph: {
    title: "Bake Nest | Premium Cakes in Delhi NCR",
    description:
      "Freshly baked premium cakes and desserts delivered across Delhi NCR.",
    siteName: "Bake Nest",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geist.className} bg-[#0f0a1f] text-white min-h-screen`}
      >
        <ScrollProgress />

        <CursorGlow />
        
        <Navbar />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}