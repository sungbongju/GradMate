"use client";

import type { CSSProperties, MouseEventHandler, ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: MouseEventHandler<HTMLDivElement>;
}

export function Card({ children, className = "", style, onClick }: CardProps) {
  return (
    <div
      className={`bg-surface border border-border rounded-[var(--r)] ${
        onClick ? "cursor-pointer hover:border-[#ddd] transition-shadow" : ""
      } ${className}`}
      style={{ boxShadow: "var(--shadow-card)", ...style }}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
