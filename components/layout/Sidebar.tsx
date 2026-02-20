"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, BookOpen, Bell, Settings } from "lucide-react";
import { useGradStore } from "@/store/useGradStore";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "개요" },
  { href: "/courses", icon: BookOpen, label: "이수현황" },
  { href: "/notices", icon: Bell, label: "공지" },
  { href: "/settings", icon: Settings, label: "설정" },
];

export function Sidebar() {
  const pathname = usePathname();
  const { data } = useGradStore();
  const name = data.profile.name;
  const initial = name ? name[0] : "";

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[var(--sidebar-w)] bg-surface border-r border-border flex flex-col z-40">
      {/* Logo */}
      <div className="px-5 py-5 flex items-center gap-2.5">
        <div className="w-[28px] h-[28px] rounded-[7px] bg-tp flex items-center justify-center">
          <span className="text-white text-[14px] font-bold">G</span>
        </div>
        <span className="text-[16px] font-semibold tracking-[-0.3px]">GradMate</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 flex flex-col gap-0.5 mt-2">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-[var(--rs)] text-[14px] font-medium transition-colors no-underline ${
                active
                  ? "bg-al text-accent"
                  : "text-ts hover:bg-surface-hover hover:text-tp"
              }`}
            >
              <item.icon size={18} strokeWidth={1.8} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User section */}
      {name && (
        <div className="px-4 py-4 border-t border-border flex items-center gap-3">
          <div className="w-[32px] h-[32px] rounded-full bg-[#e8e8e8] flex items-center justify-center shrink-0">
            <span className="text-[13px] font-semibold text-ts">{initial}</span>
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-tp truncate">{name}</p>
            <p className="text-[12px] text-tt truncate">{data.profile.dept}</p>
          </div>
        </div>
      )}
    </aside>
  );
}
