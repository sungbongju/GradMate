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
      className="fixed inset-0 z-[200] flex items-end justify-center"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30" />

      {/* Content */}
      <div
        className="relative w-full max-w-[480px] max-h-[85vh] bg-surface rounded-t-[16px] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky header */}
        <div className="px-5 py-4 flex justify-between items-center border-b border-border sticky top-0 bg-surface z-[1]">
          <p className="text-[15px] font-semibold">{title}</p>
          <button
            onClick={onClose}
            aria-label="닫기"
            className="bg-transparent border-none cursor-pointer text-tt p-1"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 pt-4 pb-6">{children}</div>
      </div>
    </div>
  );
}
