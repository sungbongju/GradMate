import { describe, it, expect } from "vitest";
import { calcGpa, calcOverall, msDone, msPct, getRequirements } from "@/lib/calculations";
import { defaultData, defaultProfile } from "@/lib/constants";
import type { Course, Milestones } from "@/lib/types";

describe("calcGpa", () => {
  it("calculates GPA from graded courses (excluding P/NP)", () => {
    const courses: Course[] = [
      { id: "1", sem: "2025-2", name: "A", cr: 3, cat: "공통필수", grade: "A+", prof: "", day: "", time: "", loc: "" },
      { id: "2", sem: "2025-2", name: "B", cr: 3, cat: "공통필수", grade: "A0", prof: "", day: "", time: "", loc: "" },
    ];
    // (4.5*3 + 4.0*3) / (3+3) = 25.5/6 = 4.25
    expect(calcGpa(courses)).toBe(4.25);
  });

  it("excludes P/NP courses from GPA calculation", () => {
    const courses: Course[] = [
      { id: "1", sem: "2025-2", name: "A", cr: 3, cat: "공통필수", grade: "A+", prof: "", day: "", time: "", loc: "" },
      { id: "2", sem: "2025-2", name: "B", cr: 1, cat: "인턴십", grade: "P", prof: "", day: "", time: "", loc: "" },
    ];
    // Only A+ course counts: 4.5*3/3 = 4.5
    expect(calcGpa(courses)).toBe(4.5);
  });

  it("returns 0 when no graded courses exist", () => {
    expect(calcGpa([])).toBe(0);
    expect(calcGpa([
      { id: "1", sem: "2025-2", name: "A", cr: 1, cat: "인턴십", grade: "P", prof: "", day: "", time: "", loc: "" },
    ])).toBe(0);
  });

  it("calculates correctly with default data", () => {
    // defaultData: A+(3cr), A0(2cr), P(1cr-excluded), A0(3cr), A+(3cr)
    // = (4.5*3 + 4.0*2 + 4.0*3 + 4.5*3) / (3+2+3+3) = (13.5+8+12+13.5)/11 = 47/11 ≈ 4.27
    const gpa = calcGpa(defaultData.courses);
    expect(gpa).toBe(4.27);
  });
});

describe("msDone / msPct", () => {
  it("msDone returns 1 for done, 0 otherwise", () => {
    expect(msDone("done")).toBe(1);
    expect(msDone("inprog")).toBe(0);
    expect(msDone("none")).toBe(0);
  });

  it("msPct returns 1 for done, 0.5 for inprog, 0 for none", () => {
    expect(msPct("done")).toBe(1);
    expect(msPct("inprog")).toBe(0.5);
    expect(msPct("none")).toBe(0);
  });
});

describe("calcOverall", () => {
  it("calculates 0% when nothing is done", () => {
    const profile = { ...defaultProfile, reqCredits: 24, reqSemesters: 4, reqGpa: 3.0 };
    const milestones: Milestones = { qualExam: "none", proposal: "none", defense: "none", presentation: "none" };
    const result = calcOverall(0, 0, 0, profile, milestones);
    expect(result).toBe(0);
  });

  it("calculates 100% when everything is complete", () => {
    const profile = { ...defaultProfile, reqCredits: 24, reqSemesters: 4, reqGpa: 3.0 };
    const milestones: Milestones = { qualExam: "done", proposal: "done", defense: "done", presentation: "done" };
    const result = calcOverall(24, 4, 4.0, profile, milestones);
    expect(result).toBe(100);
  });

  it("caps credit and semester ratios at 1.0", () => {
    const profile = { ...defaultProfile, reqCredits: 24, reqSemesters: 4, reqGpa: 3.0 };
    const milestones: Milestones = { qualExam: "done", proposal: "done", defense: "done", presentation: "done" };
    // Exceeding: 30 credits (>24), 6 semesters (>4)
    const result = calcOverall(30, 6, 4.0, profile, milestones);
    expect(result).toBe(100); // Should not exceed 100
  });

  it("gives 15% for GPA meeting threshold", () => {
    const profile = { ...defaultProfile, reqCredits: 24, reqSemesters: 4, reqGpa: 3.0 };
    const milestones: Milestones = { qualExam: "none", proposal: "none", defense: "none", presentation: "none" };
    // GPA >= 3.0 → 15%, but no other progress
    const result = calcOverall(0, 0, 3.0, profile, milestones);
    expect(result).toBe(15);
  });
});

describe("getRequirements", () => {
  it("returns 6 requirement items", () => {
    const milestones: Milestones = { qualExam: "none", proposal: "none", defense: "none", presentation: "none" };
    const reqs = getRequirements(12, 4.25, 1, defaultProfile, milestones);
    expect(reqs).toHaveLength(6);
  });

  it("marks credit requirement as met when sufficient", () => {
    const milestones: Milestones = { qualExam: "none", proposal: "none", defense: "none", presentation: "none" };
    const reqs = getRequirements(24, 4.25, 4, defaultProfile, milestones);
    expect(reqs[0].ok).toBe(true);
    expect(reqs[0].l).toBe("이수학점");
  });
});
