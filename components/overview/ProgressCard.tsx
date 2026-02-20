"use client";

import { useGradStore } from "@/store/useGradStore";
import { Card } from "@/components/ui/Card";
import { Bar } from "@/components/ui/Bar";
import {
  calcGpa,
  calcOverall,
  getSemesters,
  getTotalCredits,
} from "@/lib/calculations";

export function ProgressCard() {
  const { data } = useGradStore();
  const { profile, courses, milestones } = data;

  const totalCr = getTotalCredits(courses);
  const gpa = calcGpa(courses);
  const semCount = getSemesters(courses).length;
  const overall = calcOverall(totalCr, semCount, gpa, profile, milestones);

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between mb-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-[13px] font-medium text-ts">
            {profile.dept} · {profile.degree}
          </span>
          <span className="text-[12px] text-tt">
            {profile.admYear}년 {profile.admSem}학기 입학
          </span>
          {profile.name && (
            <span className="text-[14px] font-semibold text-tp mt-1">
              {profile.name}
              {profile.studentId && (
                <span className="text-tt font-normal text-[12px] ml-1">
                  ({profile.studentId})
                </span>
              )}
            </span>
          )}
        </div>

        <div className="flex flex-col items-end">
          <span className="text-[28px] font-bold text-accent leading-none">
            {overall}%
          </span>
          <span className="text-[11px] text-tt mt-1">졸업 진행률</span>
        </div>
      </div>

      <Bar v={overall} max={100} />
    </Card>
  );
}
