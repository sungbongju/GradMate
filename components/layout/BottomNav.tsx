"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, BookOpen, Bell, Settings } from "lucide-react";

const tabs = [
  { id: "/", icon: Activity, label: "개요" },
  { id: "/courses", icon: BookOpen, label: "이수현황" },
  { id: "/notices", icon: Bell, label: "공지" },
  { id: "/settings", icon: Settings, label: "설정" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-border"
      style={{
        background: "rgba(250,250,250,0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <div className="max-w-[480px] mx-auto flex">
        {tabs.map((t) => {
          const active = pathname === t.id;
          return (
            <Link
              key={t.id}
              href={t.id}
              className={`flex-1 py-2.5 pb-3 flex flex-col items-center gap-0.5 transition-colors ${
                active ? "text-tp" : "text-tt"
              }`}
            >
              <t.icon size={18} strokeWidth={1.8} />
              <span
                className={`text-[10px] ${active ? "font-semibold" : ""}`}
              >
                {t.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
