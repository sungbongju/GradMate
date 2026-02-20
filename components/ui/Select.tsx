"use client";

import type { ReactNode, SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  children: ReactNode;
}

export function Select({ label, children, className, ...rest }: SelectProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-[13px] font-medium text-ts">{label}</label>
      )}
      <select
        className={`py-2.5 px-3.5 border border-border rounded-[var(--rs)] text-[14px] outline-none bg-bg w-full focus:border-accent focus:ring-1 focus:ring-accent/20 transition-colors ${className ?? ""}`}
        {...rest}
      >
        {children}
      </select>
    </div>
  );
}
