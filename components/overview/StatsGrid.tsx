"use client";

import { Card } from "@/components/ui/Card";
import { Bar } from "@/components/ui/Bar";

interface StatsGridProps {
  totalCr: number;
  reqCredits: number;
  gpa: number;
  semCount: number;
  reqSemesters: number;
}

interface StatItem {
  label: string;
  current: string;
  target: string;
  value: number;
  max: number;
}

export function StatsGrid({
  totalCr,
  reqCredits,
  gpa,
  semCount,
  reqSemesters,
}: StatsGridProps) {
  const stats: StatItem[] = [
    {
      label: "이수학점",
      current: `${totalCr}`,
      target: `${reqCredits}`,
      value: totalCr,
      max: reqCredits,
    },
    {
      label: "평점평균",
      current: `${gpa}`,
      target: "4.5",
      value: gpa,
      max: 4.5,
    },
    {
      label: "등록학기",
      current: `${semCount}`,
      target: `${reqSemesters}`,
      value: semCount,
      max: reqSemesters,
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-2.5">
      {stats.map((s) => (
        <Card key={s.label} className="p-3.5 flex flex-col gap-2">
          <span className="text-[11px] text-tt">{s.label}</span>
          <div className="flex items-baseline gap-0.5">
            <span className="text-[18px] font-bold text-tp">{s.current}</span>
            <span className="text-[11px] text-tt">/ {s.target}</span>
          </div>
          <Bar v={s.value} max={s.max} />
        </Card>
      ))}
    </div>
  );
}
