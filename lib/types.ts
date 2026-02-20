export interface Profile {
  name: string;
  studentId: string;
  dept: string;
  degree: string;
  admYear: string;
  admSem: string;
  reqCredits: number;
  reqSemesters: number;
  reqGpa: number;
}

export interface Course {
  id: string;
  sem: string;
  name: string;
  cr: number;
  cat: string;
  grade: string;
  prof: string;
  day: string;
  time: string;
  loc: string;
}

export type MilestoneStatus = "none" | "inprog" | "done";

export interface Milestones {
  qualExam: MilestoneStatus;
  proposal: MilestoneStatus;
  defense: MilestoneStatus;
  presentation: MilestoneStatus;
}

export interface GradMateData {
  version: number;
  profile: Profile;
  courses: Course[];
  milestones: Milestones;
}

export interface Requirement {
  l: string;
  cur: string;
  tgt: string;
  p: number;
  ok: boolean;
  d: string;
}

export interface Notice {
  id: string;
  title: string;
  date: string;
  source: NoticeSource;
  category: NoticeCategory;
  url: string;
  isNew: boolean;
  isRelevant: boolean;
  relevanceReason?: string;
  isPinned: boolean;
}

export type NoticeSource = "대학원" | "학사일정" | "학교";

export type NoticeCategory =
  | "수강신청"
  | "등록/장학"
  | "졸업/학위"
  | "학사행정"
  | "연구/학술"
  | "채용/인턴"
  | "일반";

export interface NoticeAPIResponse {
  notices: Notice[];
  meta: {
    total: number;
    updatedAt: string;
    sources: {
      name: string;
      url: string;
      count: number;
      status: "ok" | "error";
    }[];
  };
}
