import Navbar from "@/components/dashboard/Navbar";
import Section from "@/components/Section";
import type { Metadata } from "next";

export const metadata: Metadata = {
 title: "My Account | Bansl E-commerce",
 description: "A Next.js and TypeScript storefront starter",
};

export default function RootLayout({
 children,
}: Readonly<{
 children: React.ReactNode;
}>) {
 return (
  <Section title="Account">
   <div className="flex w-full">
    <Navbar />
    <div>{children}</div>
   </div>
  </Section>
 );
}
