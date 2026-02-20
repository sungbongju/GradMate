"use client";

import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";

const variantClasses = {
  default:
    "py-2 px-4 bg-surface border border-border rounded-[var(--rs)] text-[14px] font-medium text-tp inline-flex items-center gap-2 cursor-pointer hover:bg-surface-hover transition-colors",
  accent:
    "py-2 px-4 bg-accent border-none rounded-[var(--rs)] text-[14px] font-medium text-white inline-flex items-center gap-2 cursor-pointer hover:bg-accent-hover transition-colors",
  danger:
    "py-2 px-4 bg-dl border-none rounded-[var(--rs)] text-[14px] font-medium text-danger inline-flex items-center gap-2 cursor-pointer hover:bg-[#fdd] transition-colors",
  ghost:
    "py-1.5 px-2.5 bg-transparent border-none rounded-[var(--rs)] text-[13px] text-tt inline-flex items-center gap-1.5 cursor-pointer hover:bg-surface-hover hover:text-tp transition-colors",
} as const;

type BtnVariant = keyof typeof variantClasses;

interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: BtnVariant;
  style?: CSSProperties;
}

export function Btn({
  children,
  variant = "default",
  style,
  ...rest
}: BtnProps) {
  return (
    <button
      className={variantClasses[variant] ?? variantClasses.default}
      style={style}
      {...rest}
    >
      {children}
    </button>
  );
}
