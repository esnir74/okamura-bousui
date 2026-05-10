import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "防水工事は「オカムラ防水工業」にお任せください│北葛飾郡松伏町",
  description:
    "北葛飾郡松伏町にあります「オカムラ防水工業」では、地元の埼玉で30余年、防水・水漏れ・雨漏りの工事を行っております。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full flex flex-col font-sans text-ink bg-base antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
