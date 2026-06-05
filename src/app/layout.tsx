import type { Metadata } from "next";
import { Outfit, Pixelify_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TOLO | Software & Design Solutions",
  description: "TOLO is a leading software company providing innovative software and design solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${pixelify.variable} font-sans h-full antialiased dark`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-background text-foreground selection:bg-primary/30">
        <CustomCursor />
        <SmoothScroll />
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
