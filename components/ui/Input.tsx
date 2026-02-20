"use client";

import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className, ...rest }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-[13px] font-medium text-ts">{label}</label>
      )}
      <input
        className={`py-2.5 px-3.5 border border-border rounded-[var(--rs)] text-[14px] outline-none bg-bg w-full focus:border-accent focus:ring-1 focus:ring-accent/20 transition-colors ${className ?? ""}`}
        {...rest}
      />
    </div>
  );
}
