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
      className={`inline-flex px-2 py-0.5 rounded text-[11px] font-medium leading-[18px] whitespace-nowrap ${classes}`}
    >
      {children}
    </span>
  );
}
