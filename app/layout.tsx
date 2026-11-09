import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import StaticHeader from '@/components/static-header'
import StaticFooter from '@/components/static-footer' 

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth `}
    >
      <body className="min-h-full flex flex-col">
        <StaticHeader />
        {children}
        <StaticFooter />
      </body>
    </html>
  );
}
