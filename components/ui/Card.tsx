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
      className={`bg-surface border border-border rounded-[var(--r)] ${className}`}
      style={style}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
