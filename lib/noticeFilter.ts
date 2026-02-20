import type { NoticeCategory } from "./types";

export function categorizeNotice(title: string): NoticeCategory {
  const t = title.toLowerCase();

  const rules: [string[], NoticeCategory][] = [
    [["수강신청", "수강정정", "수강취소", "수강 신청", "수강 정정", "수강편람", "개설과목"], "수강신청"],
    [["등록금", "장학", "학자금", "납부", "감면", "장학금", "등록 금"], "등록/장학"],
    [["졸업", "학위논문", "자격시험", "학위수여", "본심사", "연구계획서", "논문심사", "학위 논문"], "졸업/학위"],
    [["휴학", "복학", "재입학", "제적", "증명서", "학적", "연장등록"], "학사행정"],
    [["학술", "세미나", "연구비", "논문발표", "학술대회", "연구과제", "연구소식"], "연구/학술"],
    [["채용", "인턴", "모집", "선발", "지원자"], "채용/인턴"],
  ];

  for (const [keywords, category] of rules) {
    if (keywords.some((k) => t.includes(k))) return category;
  }

  return "일반";
}

export function checkRelevance(
  title: string,
  dept: string,
  degree: string
): { isRelevant: boolean; relevanceReason?: string } {
  const t = title.toLowerCase();
  const deptLower = dept.toLowerCase();

  if (t.includes(deptLower) || t.includes("ai헬스케어") || t.includes("ai보건")) {
    return { isRelevant: true, relevanceReason: `${dept} 관련` };
  }

  const universalKeywords = [
    { keyword: "수강신청", reason: "수강신청 관련" },
    { keyword: "수강정정", reason: "수강정정 관련" },
    { keyword: "등록금", reason: "등록금 관련" },
    { keyword: "장학", reason: "장학금 관련" },
    { keyword: "졸업", reason: "졸업 관련" },
    { keyword: "학위", reason: "학위 관련" },
    { keyword: "자격시험", reason: "자격시험 관련" },
    { keyword: "휴학", reason: "학사행정" },
    { keyword: "복학", reason: "학사행정" },
    { keyword: "전체", reason: "전체 공지" },
    { keyword: "일반대학원", reason: "대학원 공지" },
    { keyword: "학사일정", reason: "학사일정" },
    { keyword: "논문", reason: "논문 관련" },
    { keyword: "연구", reason: "연구 관련" },
  ];

  for (const { keyword, reason } of universalKeywords) {
    if (t.includes(keyword)) {
      return { isRelevant: true, relevanceReason: reason };
    }
  }

  if (t.includes(degree)) {
    return { isRelevant: true, relevanceReason: `${degree}과정 관련` };
  }

  return { isRelevant: false };
}
