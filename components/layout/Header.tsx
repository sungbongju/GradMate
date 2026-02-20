"use client";

import { useGradStore } from "@/store/useGradStore";

export function Header() {
  const { data } = useGradStore();
  const initial = data.profile.name ? data.profile.name[0] : "";

  return (
    <header
      className="sticky top-0 z-50 border-b border-border"
      style={{
        background: "rgba(250,250,250,0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <div className="max-w-[480px] mx-auto flex items-center justify-between px-5 py-3">
        <div className="flex items-center gap-2">
          <div className="w-[26px] h-[26px] rounded-[6px] bg-tp flex items-center justify-center">
            <span className="text-white text-[13px] font-bold">G</span>
          </div>
          <span className="text-[15px] font-semibold tracking-[-0.3px]">
            GradMate
          </span>
        </div>
        {initial && (
          <div className="w-[30px] h-[30px] rounded-full bg-[#e8e8e8] flex items-center justify-center">
            <span className="text-[12px] font-semibold text-ts">{initial}</span>
          </div>
        )}
      </div>
    </header>
  );
}
