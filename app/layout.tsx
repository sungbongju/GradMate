import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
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
        <div className="flex min-h-screen">
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0 ml-[var(--sidebar-w)]">
            <TopBar />
            <main className="flex-1 px-8 py-6 max-w-[var(--content-max)] w-full mx-auto">
              {children}
            </main>
          </div>
        </div>
        <ChatFAB />
      </body>
    </html>
  );
}
