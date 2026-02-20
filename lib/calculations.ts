import { gradeMap } from "./constants";
import type { Course, Profile, Milestones, MilestoneStatus, Requirement } from "./types";

export function calcGpa(courses: Course[]): number {
  const graded = courses.filter(
    (c) => c.grade && c.grade !== "P" && c.grade !== "NP"
  );
  if (graded.length === 0) return 0;

  const totalPoints = graded.reduce(
    (sum, c) => sum + (gradeMap[c.grade] || 0) * c.cr,
    0
  );
  const totalCredits = graded.reduce((sum, c) => sum + c.cr, 0);

  return Math.round((totalPoints / totalCredits) * 100) / 100;
}

export function msDone(status: MilestoneStatus): number {
  return status === "done" ? 1 : 0;
}

export function msPct(status: MilestoneStatus): number {
  if (status === "done") return 1;
  if (status === "inprog") return 0.5;
  return 0;
}

export function calcOverall(
  totalCr: number,
  semCount: number,
  gpa: number,
  profile: Profile,
  milestones: Milestones
): number {
  return Math.round(
    Math.min(totalCr / profile.reqCredits, 1) * 25 +
      Math.min(semCount / profile.reqSemesters, 1) * 20 +
      (gpa >= profile.reqGpa ? 15 : 0) +
      msDone(milestones.qualExam) * 15 +
      msDone(milestones.defense) * 15 +
      msDone(milestones.presentation) * 10
  );
}

export function getSemesters(courses: Course[]): string[] {
  return [...new Set(courses.map((c) => c.sem))].sort();
}

export function getTotalCredits(courses: Course[]): number {
  return courses.reduce((sum, c) => sum + c.cr, 0);
}

export function getRequirements(
  totalCr: number,
  gpa: number,
  semCount: number,
  profile: Profile,
  milestones: Milestones
): Requirement[] {
  return [
    {
      l: "이수학점",
      cur: `${totalCr}`,
      tgt: `${profile.reqCredits}학점`,
      p: totalCr / profile.reqCredits,
      ok: totalCr >= profile.reqCredits,
      d: `총 ${profile.reqCredits}학점 이상 이수`,
    },
    {
      l: "등록학기",
      cur: `${semCount}`,
      tgt: `${profile.reqSemesters}학기`,
      p: semCount / profile.reqSemesters,
      ok: semCount >= profile.reqSemesters,
      d: `${profile.reqSemesters}학기 이상 등록`,
    },
    {
      l: "평점평균",
      cur: `${gpa}`,
      tgt: `${profile.reqGpa} 이상`,
      p: gpa >= profile.reqGpa ? 1 : gpa / profile.reqGpa,
      ok: gpa >= profile.reqGpa,
      d: `GPA ${profile.reqGpa} 이상 유지`,
    },
    {
      l: "자격시험",
      cur: milestones.qualExam === "done" ? "합격" : milestones.qualExam === "inprog" ? "진행 중" : "미진행",
      tgt: "합격",
      p: msPct(milestones.qualExam),
      ok: milestones.qualExam === "done",
      d: "종합시험 또는 자격시험 합격",
    },
    {
      l: "학위논문",
      cur: milestones.defense === "done" ? "합격" : milestones.defense === "inprog" ? "진행 중" : "미진행",
      tgt: "합격",
      p: msPct(milestones.defense),
      ok: milestones.defense === "done",
      d: "학위논문 본심사 합격",
    },
    {
      l: "학술발표",
      cur: milestones.presentation === "done" ? "완료" : milestones.presentation === "inprog" ? "진행 중" : "미진행",
      tgt: "1편 이상",
      p: msPct(milestones.presentation),
      ok: milestones.presentation === "done",
      d: "학술대회 발표 또는 논문 게재 1편 이상",
    },
  ];
}
