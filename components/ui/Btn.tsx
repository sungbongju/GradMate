"use client";

import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";

const variantClasses = {
  default:
    "py-[7px] px-[14px] bg-surface border border-border rounded-[var(--rs)] text-[13px] font-medium text-tp inline-flex items-center gap-1.5 cursor-pointer",
  accent:
    "py-[7px] px-[14px] bg-accent border-none rounded-[var(--rs)] text-[13px] font-medium text-white inline-flex items-center gap-1.5 cursor-pointer",
  danger:
    "py-[7px] px-[14px] bg-dl border-none rounded-[var(--rs)] text-[13px] font-medium text-danger inline-flex items-center gap-1.5 cursor-pointer",
  ghost:
    "py-1 px-2 bg-transparent border-none rounded-[var(--rs)] text-[12px] text-tt inline-flex items-center gap-1 cursor-pointer",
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
