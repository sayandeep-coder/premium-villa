import type { Metadata } from "next";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aureate Estates | Luxury Villa Portfolio",
  description:
    "A private practice curating a small, considered portfolio of luxury villas worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
