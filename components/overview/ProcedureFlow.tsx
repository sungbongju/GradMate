"use client";

import { Card } from "@/components/ui/Card";
import { Check } from "lucide-react";
import type { Milestones, MilestoneStatus } from "@/lib/types";

interface ProcedureFlowProps {
  milestones: Milestones;
}

interface Step {
  label: string;
  status: MilestoneStatus;
}

function getStepColors(status: MilestoneStatus) {
  if (status === "done") {
    return {
      bg: "var(--sl)",
      color: "var(--success)",
      border: "var(--success)",
    };
  }
  if (status === "inprog") {
    return {
      bg: "var(--wl)",
      color: "var(--warning)",
      border: "var(--warning)",
    };
  }
  return {
    bg: "#f5f5f5",
    color: "#999",
    border: "#e8e8e8",
  };
}

export function ProcedureFlow({ milestones }: ProcedureFlowProps) {
  const steps: Step[] = [
    { label: "자격시험", status: milestones.qualExam },
    { label: "연구계획서", status: milestones.proposal },
    { label: "심사위원\n제청", status: "none" },
    { label: "본심사", status: milestones.defense },
    { label: "학술발표", status: milestones.presentation },
    { label: "논문 제출", status: "none" },
  ];

  return (
    <Card className="p-5">
      <h2 className="text-[15px] font-semibold text-tp mb-4">
        학위취득 절차
      </h2>

      <div className="flex items-start gap-1">
        {steps.map((step, i) => {
          const colors = getStepColors(step.status);
          return (
            <div
              key={step.label}
              className="flex items-center flex-1 min-w-0"
            >
              {/* Step circle + label */}
              <div className="flex flex-col items-center gap-1.5 flex-1 min-w-0">
                <div
                  className="w-[32px] h-[32px] rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background: colors.bg,
                    border: `1.5px solid ${colors.border}`,
                  }}
                >
                  {step.status === "done" ? (
                    <Check
                      size={14}
                      strokeWidth={2.5}
                      style={{ color: colors.color }}
                    />
                  ) : (
                    <span
                      className="text-[11px] font-semibold"
                      style={{ color: colors.color }}
                    >
                      {i + 1}
                    </span>
                  )}
                </div>
                <span
                  className="text-[10px] text-center leading-[13px] whitespace-pre-line"
                  style={{ color: colors.color }}
                >
                  {step.label}
                </span>
              </div>

              {/* Connector line (not after the last step) */}
              {i < steps.length - 1 && (
                <div
                  className="h-[1.5px] w-2 flex-shrink-0 mt-[-18px]"
                  style={{
                    background:
                      step.status === "done" ? "var(--success)" : "#e0e0e0",
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
