"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 backdrop-blur-[2px]" />

      {/* Content */}
      <div
        className="relative w-full max-w-[560px] max-h-[85vh] bg-surface rounded-[var(--r)] overflow-auto"
        style={{ boxShadow: "var(--shadow-lg)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky header */}
        <div className="px-6 py-5 flex justify-between items-center border-b border-border sticky top-0 bg-surface z-[1]">
          <p className="text-[16px] font-semibold">{title}</p>
          <button
            onClick={onClose}
            aria-label="닫기"
            className="bg-transparent border-none cursor-pointer text-tt hover:text-tp p-1.5 rounded-[var(--rs)] hover:bg-surface-hover transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 pt-5 pb-7">{children}</div>
      </div>
    </div>
  );
}
