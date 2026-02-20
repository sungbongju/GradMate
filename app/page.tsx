"use client";

import { useGradStore } from "@/store/useGradStore";
import {
  calcGpa,
  getSemesters,
  getTotalCredits,
  getRequirements,
} from "@/lib/calculations";
import { ProgressCard } from "@/components/overview/ProgressCard";
import { StatsGrid } from "@/components/overview/StatsGrid";
import { RequirementsList } from "@/components/overview/RequirementsList";
import { ProcedureFlow } from "@/components/overview/ProcedureFlow";

export default function OverviewPage() {
  const { data } = useGradStore();
  const { profile, courses, milestones } = data;

  const totalCr = getTotalCredits(courses);
  const gpa = calcGpa(courses);
  const semCount = getSemesters(courses).length;
  const requirements = getRequirements(totalCr, gpa, semCount, profile, milestones);

  return (
    <div className="flex flex-col gap-6">
      {/* Row 1: Progress banner */}
      <div className="fu fu1">
        <ProgressCard />
      </div>

      {/* Row 2: Stats */}
      <div className="fu fu2">
        <StatsGrid
          totalCr={totalCr}
          reqCredits={profile.reqCredits}
          gpa={gpa}
          semCount={semCount}
          reqSemesters={profile.reqSemesters}
        />
      </div>

      {/* Row 3: Requirements */}
      <div className="fu fu3">
        <RequirementsList requirements={requirements} />
      </div>

      {/* Row 4: Procedure */}
      <div className="fu fu4">
        <ProcedureFlow milestones={milestones} />
      </div>
    </div>
  );
}
