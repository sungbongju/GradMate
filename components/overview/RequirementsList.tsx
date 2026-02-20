"use client";

import { Card } from "@/components/ui/Card";
import { Bar } from "@/components/ui/Bar";
import { Check, ListChecks } from "lucide-react";
import type { Requirement } from "@/lib/types";

interface RequirementsListProps {
  requirements: Requirement[];
}

export function RequirementsList({ requirements }: RequirementsListProps) {
  const doneCount = requirements.filter((r) => r.ok).length;

  return (
    <Card className="overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <ListChecks size={18} strokeWidth={1.8} className="text-accent" />
          <h2 className="text-[16px] font-semibold text-tp">졸업 요건</h2>
        </div>
        <span className="text-[13px] text-tt">
          <span className="text-accent font-semibold">{doneCount}</span> / {requirements.length} 충족
        </span>
      </div>

      {/* Requirements */}
      <div className="divide-y divide-border">
        {requirements.map((req, i) => (
          <div key={req.l} className="px-6 py-4 flex items-center gap-4">
            {/* Status indicator */}
            <div
              className={`w-[30px] h-[30px] rounded-full flex items-center justify-center shrink-0 ${
                req.ok
                  ? "bg-success text-white"
                  : "bg-[#f5f5f5] border border-border"
              }`}
            >
              {req.ok ? (
                <Check size={15} strokeWidth={2.5} />
              ) : (
                <span className="text-[12px] font-semibold text-tt">{i + 1}</span>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className={`text-[14px] font-medium ${req.ok ? "text-success" : "text-tp"}`}>
                  {req.l}
                </span>
                <span className="text-[14px] tabular-nums">
                  <span className={`font-semibold ${req.ok ? "text-success" : "text-tp"}`}>{req.cur}</span>
                  <span className="text-tt"> / {req.tgt}</span>
                </span>
              </div>
              <Bar v={req.p} max={1} color={req.ok ? "var(--success)" : "var(--accent)"} />
              <p className="text-[12px] text-tt mt-1.5">{req.d}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
