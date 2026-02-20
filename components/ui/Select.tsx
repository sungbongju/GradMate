"use client";

import type { ReactNode, SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  children: ReactNode;
}

export function Select({ label, children, className, ...rest }: SelectProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-[12px] font-medium text-ts">{label}</label>
      )}
      <select
        className={`py-2 px-3 border border-border rounded-[var(--rs)] text-[13px] outline-none bg-bg w-full ${className ?? ""}`}
        {...rest}
      >
        {children}
      </select>
    </div>
  );
}
