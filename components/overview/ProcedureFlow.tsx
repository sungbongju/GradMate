"use client";

import { Card } from "@/components/ui/Card";
import { Check, ArrowRight, Route } from "lucide-react";
import type { Milestones, MilestoneStatus } from "@/lib/types";

interface ProcedureFlowProps {
  milestones: Milestones;
}

interface Step {
  label: string;
  status: MilestoneStatus;
}

export function ProcedureFlow({ milestones }: ProcedureFlowProps) {
  const steps: Step[] = [
    { label: "자격시험", status: milestones.qualExam },
    { label: "연구계획서", status: milestones.proposal },
    { label: "심사위원 제청", status: "none" },
    { label: "본심사", status: milestones.defense },
    { label: "학술발표", status: milestones.presentation },
    { label: "논문 제출", status: "none" },
  ];

  return (
    <Card className="overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border flex items-center gap-2.5">
        <Route size={18} strokeWidth={1.8} className="text-accent" />
        <h2 className="text-[16px] font-semibold text-tp">학위취득 절차</h2>
      </div>

      {/* Steps */}
      <div className="px-6 py-5">
        <div className="flex items-center justify-between">
          {steps.map((step, i) => (
            <div key={step.label} className="flex items-center">
              {/* Step */}
              <div className="flex flex-col items-center gap-2 min-w-[60px]">
                <div
                  className={`w-[40px] h-[40px] rounded-full flex items-center justify-center transition-colors ${
                    step.status === "done"
                      ? "bg-success text-white"
                      : step.status === "inprog"
                        ? "bg-wl border-2 border-warning"
                        : "bg-[#f5f5f5] border border-border"
                  }`}
                >
                  {step.status === "done" ? (
                    <Check size={18} strokeWidth={2.5} />
                  ) : (
                    <span
                      className={`text-[13px] font-semibold ${
                        step.status === "inprog" ? "text-warning" : "text-tt"
                      }`}
                    >
                      {i + 1}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[12px] text-center leading-tight font-medium ${
                    step.status === "done"
                      ? "text-success"
                      : step.status === "inprog"
                        ? "text-warning"
                        : "text-tt"
                  }`}
                >
                  {step.label}
                </span>
              </div>

              {/* Arrow connector */}
              {i < steps.length - 1 && (
                <ArrowRight
                  size={14}
                  className={`mx-1 shrink-0 ${
                    step.status === "done" ? "text-success" : "text-border"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
