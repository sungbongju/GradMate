"use client";

import { Card } from "@/components/ui/Card";
import { Bar } from "@/components/ui/Bar";
import { BookOpen, Star, Calendar } from "lucide-react";
import type { ElementType } from "react";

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
  icon: ElementType;
  color: string;
  bgColor: string;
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
      icon: BookOpen,
      color: "#1a56db",
      bgColor: "#e8effc",
    },
    {
      label: "평점평균",
      current: `${gpa}`,
      target: "4.5",
      value: gpa,
      max: 4.5,
      icon: Star,
      color: "#d97706",
      bgColor: "#fef3c7",
    },
    {
      label: "등록학기",
      current: `${semCount}`,
      target: `${reqSemesters}`,
      value: semCount,
      max: reqSemesters,
      icon: Calendar,
      color: "#16a34a",
      bgColor: "#dcfce7",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map((s) => (
        <Card key={s.label} className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <div
              className="w-[32px] h-[32px] rounded-[8px] flex items-center justify-center"
              style={{ background: s.bgColor }}
            >
              <s.icon size={16} strokeWidth={1.8} style={{ color: s.color }} />
            </div>
            <span className="text-[13px] text-tt font-medium">{s.label}</span>
          </div>
          <div className="flex items-baseline gap-1 mb-3">
            <span className="text-[26px] font-bold text-tp leading-none">{s.current}</span>
            <span className="text-[14px] text-tt font-medium">/ {s.target}</span>
          </div>
          <Bar v={s.value} max={s.max} color={s.color} />
        </Card>
      ))}
    </div>
  );
}
