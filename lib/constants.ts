import type { Profile, Milestones, GradMateData } from "./types";

export const STORAGE_KEY = "gradmate_data";

export const gradeMap: Record<string, number> = {
  "A+": 4.5,
  A0: 4.0,
  "B+": 3.5,
  B0: 3.0,
  "C+": 2.5,
  C0: 2.0,
  "D+": 1.5,
  D0: 1.0,
  F: 0,
};

export const gradeSet = new Set([
  "A+", "A0", "A", "B+", "B0", "B", "C+", "C0", "C",
  "D+", "D0", "D", "F", "P", "NP",
]);

export const catSet = new Set([
  "공통필수", "전공필수", "전공선택", "인턴십", "연구지도",
  "교양필수", "교양선택", "일반선택",
]);

export const catMap: Record<string, string> = {
  공통필수: "공통필수",
  전공필수: "전공필수",
  전공선택: "전공선택",
  인턴십: "인턴십",
  연구지도: "연구지도",
  교양필수: "교양필수",
  교양선택: "교양선택",
  일반선택: "일반선택",
  교직: "전공선택",
};

export const departments = [
  "AI헬스케어융합학과",
  "의학과",
  "간호학과",
  "생명과학과",
  "바이오융합과학과",
  "약학과",
  "고령친화산업학과",
];

export const degreeOptions = ["석사", "박사", "석·박사통합"];

export const categories = ["공통필수", "전공필수", "전공선택", "인턴십", "연구지도"];

export const grades = [
  "", "A+", "A0", "B+", "B0", "C+", "C0", "D+", "D0", "F", "P", "NP",
];

export const days = ["", "월", "화", "수", "목", "금", "토"];

export const msLabels: Record<keyof Milestones, string> = {
  qualExam: "자격시험",
  proposal: "연구계획서",
  defense: "학위논문 본심사",
  presentation: "학술발표",
};

export const msOptions = [
  { v: "none" as const, l: "미진행" },
  { v: "inprog" as const, l: "진행 중" },
  { v: "done" as const, l: "완료" },
];

export const defaultProfile: Profile = {
  name: "",
  studentId: "",
  dept: "AI헬스케어융합학과",
  degree: "석사",
  admYear: "2025",
  admSem: "2",
  reqCredits: 24,
  reqSemesters: 4,
  reqGpa: 3.0,
};

export const defaultMilestones: Milestones = {
  qualExam: "none",
  proposal: "none",
  defense: "none",
  presentation: "none",
};

export const defaultData: GradMateData = {
  version: 1,
  profile: defaultProfile,
  courses: [
    { id: "c1", sem: "2025-2", name: "융합연구방법론(AI)", cr: 3, cat: "공통필수", grade: "A+", prof: "박대근", day: "목", time: "09:00", loc: "미래관316" },
    { id: "c2", sem: "2025-2", name: "AI응용사례연구Ⅰ", cr: 2, cat: "전공선택", grade: "A0", prof: "정경인", day: "금", time: "10:00", loc: "" },
    { id: "c3", sem: "2025-2", name: "펨테크디지털헬스케어 인턴십", cr: 1, cat: "인턴십", grade: "P", prof: "한현욱", day: "월", time: "12:00", loc: "" },
    { id: "c4", sem: "2025-2", name: "의료인공지능", cr: 3, cat: "공통필수", grade: "A0", prof: "조백환", day: "수", time: "13:00", loc: "차바이오컴플렉스 B205" },
    { id: "c5", sem: "2025-2", name: "인공지능을 활용한 시계열 예측", cr: 3, cat: "전공선택", grade: "A+", prof: "박대근", day: "목", time: "13:00", loc: "미래관509" },
  ],
  milestones: defaultMilestones,
};
