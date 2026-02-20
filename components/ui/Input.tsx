"use client";

import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className, ...rest }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-[12px] font-medium text-ts">{label}</label>
      )}
      <input
        className={`py-2 px-3 border border-border rounded-[var(--rs)] text-[13px] outline-none bg-bg w-full ${className ?? ""}`}
        {...rest}
      />
    </div>
  );
}
