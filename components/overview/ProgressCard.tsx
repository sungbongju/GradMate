"use client";

import { useGradStore } from "@/store/useGradStore";
import { Bar } from "@/components/ui/Bar";
import {
  calcGpa,
  calcOverall,
  getSemesters,
  getTotalCredits,
} from "@/lib/calculations";
import { GraduationCap } from "lucide-react";

export function ProgressCard() {
  const { data } = useGradStore();
  const { profile, courses, milestones } = data;

  const totalCr = getTotalCredits(courses);
  const gpa = calcGpa(courses);
  const semCount = getSemesters(courses).length;
  const overall = calcOverall(totalCr, semCount, gpa, profile, milestones);

  return (
    <div className="rounded-[var(--r)] p-6 bg-gradient-to-br from-[#1a56db] to-[#1e40af] text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full bg-white/5 -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[120px] h-[120px] rounded-full bg-white/5 translate-y-1/2 -translate-x-1/4" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <GraduationCap size={20} strokeWidth={1.8} />
              <span className="text-[14px] font-medium text-white/80">졸업 진행률</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-[48px] font-bold leading-none tracking-tight">{overall}</span>
              <span className="text-[20px] font-medium text-white/70">%</span>
            </div>
          </div>

          <div className="text-right text-white/70">
            <p className="text-[14px] font-medium text-white/90">{profile.dept}</p>
            <p className="text-[13px]">{profile.degree} · {profile.admYear}년 {profile.admSem}학기</p>
            {profile.name && (
              <p className="text-[13px] text-white/90 mt-0.5 font-medium">{profile.name}</p>
            )}
          </div>
        </div>

        <div className="h-2 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-white transition-[width] duration-[0.6s] ease-in-out"
            style={{ width: `${Math.min(overall, 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
