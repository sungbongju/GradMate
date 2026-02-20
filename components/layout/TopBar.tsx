"use client";

import { usePathname } from "next/navigation";

const pageTitles: Record<string, string> = {
  "/": "개요",
  "/courses": "이수현황",
  "/notices": "공지사항",
  "/settings": "설정",
};

export function TopBar() {
  const pathname = usePathname();
  const title = pageTitles[pathname] || "GradMate";

  return (
    <header className="sticky top-0 z-30 bg-[rgba(255,255,255,0.9)] backdrop-blur-sm border-b border-border px-8 py-4">
      <h1 className="text-[18px] font-semibold text-tp">{title}</h1>
    </header>
  );
}
