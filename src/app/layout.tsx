import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { RequestProvider } from "@/contexts/RequestContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileNav from "@/components/layout/MobileNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "モノサポ - 出品代行サービス",
  description: "あなたの「売りたい」をプロがサポート。面倒な出品作業はすべておまかせ。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AuthProvider>
          <RequestProvider>
            <Header />
            <main className="pb-20 md:pb-0">{children}</main>
            <Footer />
            <MobileNav />
          </RequestProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
