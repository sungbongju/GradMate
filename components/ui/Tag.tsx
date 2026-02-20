"use client";

import type { ReactNode } from "react";

const colorMap = {
  default: "bg-[#f0f0f0] text-ts",
  accent: "bg-al text-accent",
  success: "bg-sl text-success",
  warning: "bg-wl text-warning",
  danger: "bg-dl text-danger",
} as const;

type TagColor = keyof typeof colorMap;

interface TagProps {
  children: ReactNode;
  color?: TagColor;
}

export function Tag({ children, color = "default" }: TagProps) {
  const classes = colorMap[color] ?? colorMap.default;
  return (
    <span
      className={`inline-flex px-2.5 py-1 rounded-[var(--rs)] text-[12px] font-medium leading-[20px] whitespace-nowrap ${classes}`}
    >
      {children}
    </span>
  );
}
