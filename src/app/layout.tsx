import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Toaster } from "@/components/ui/sonner";
import { domMax, LazyMotion, MotionConfig } from "motion/react";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const sans = Poppins({
 variable: "--font-montserrat-sans",
 subsets: ["latin"],
 weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
 title: "Bansl E-commerce",
 description: "A Next.js and TypeScript storefront starter",
};

export default function RootLayout({
 children,
}: Readonly<{
 children: React.ReactNode;
}>) {
 return (
  <html lang="en" className="scroll-smooth">
   <body className={`${sans.variable} antialiased !pt-[141px]`}>
    <MotionConfig reducedMotion="user">
     <LazyMotion features={domMax}>
      <Header />
      <main className="min-h-[80dvh]">{children}</main>
      <Footer />
      <Toaster position="top-right" closeButton />
     </LazyMotion>
    </MotionConfig>
   </body>
  </html>
 );
}
