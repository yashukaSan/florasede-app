import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import StaticHeader from '@/components/static-header'
import StaticFooter from '@/components/static-footer' 
import { Roboto, Lora, Syne, Bebas_Neue, Manrope, Outfit } from "next/font/google";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
});


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Florasede",
  description: "Flowers marketplace",
};

export default function RootLayout({ children }: {children:React.ReactNode}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${roboto.variable} ${lora.variable} ${syne.variable} ${bebasNeue.variable} ${manrope.variable} ${outfit.variable} h-full w-screen overflow-x-hidden antialiased scroll-smooth `}
    >
      <body className={`min-h-full w-screen flex flex-col `}>
        <StaticHeader />
        {children}
        <StaticFooter />
      </body>
    </html>
  );
}
