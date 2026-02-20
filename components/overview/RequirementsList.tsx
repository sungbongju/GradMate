"use client";

import { Card } from "@/components/ui/Card";
import { Bar } from "@/components/ui/Bar";
import { Check } from "lucide-react";
import type { Requirement } from "@/lib/types";

interface RequirementsListProps {
  requirements: Requirement[];
}

export function RequirementsList({ requirements }: RequirementsListProps) {
  return (
    <Card className="p-5">
      <h2 className="text-[15px] font-semibold text-tp mb-4">졸업 요건</h2>

      <div className="flex flex-col gap-4">
        {requirements.map((req, i) => (
          <div key={req.l} className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2.5">
              {/* numbered circle or checkmark */}
              <div
                className={`w-[22px] h-[22px] rounded-full flex items-center justify-center flex-shrink-0 ${
                  req.ok
                    ? "bg-success"
                    : "border border-border bg-surface"
                }`}
              >
                {req.ok ? (
                  <Check size={12} strokeWidth={2.5} className="text-white" />
                ) : (
                  <span className="text-[11px] font-semibold text-tt">
                    {i + 1}
                  </span>
                )}
              </div>

              {/* label and values */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[13px] font-medium ${
                      req.ok ? "text-success" : "text-tp"
                    }`}
                  >
                    {req.l}
                  </span>
                  <span className="text-[12px] text-ts">
                    {req.cur}{" "}
                    <span className="text-tt">/ {req.tgt}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* progress bar */}
            <div className="ml-[34px]">
              <Bar
                v={req.p}
                max={1}
                color={
                  req.ok ? "var(--success)" : "var(--accent)"
                }
              />
            </div>

            {/* description */}
            <p className="ml-[34px] text-[11px] text-tt leading-[16px]">
              {req.d}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}
