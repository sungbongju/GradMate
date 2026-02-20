import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { ChatFAB } from "@/components/layout/ChatFAB";

export const metadata: Metadata = {
  title: "GradMate",
  description: "차의과학대학교 대학원생 졸업요건 추적 대시보드",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <Header />
        <main className="max-w-[480px] mx-auto px-5 pt-3.5 pb-[100px]">
          {children}
        </main>
        <BottomNav />
        <ChatFAB />
      </body>
    </html>
  );
}
