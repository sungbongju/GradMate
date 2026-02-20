import { describe, it, expect } from "vitest";
import { categorizeNotice, checkRelevance } from "@/lib/noticeFilter";

describe("categorizeNotice", () => {
  it("categorizes 수강신청 related titles", () => {
    expect(categorizeNotice("2026학년도 1학기 수강신청 안내")).toBe("수강신청");
    expect(categorizeNotice("수강정정 기간 안내")).toBe("수강신청");
    expect(categorizeNotice("개설과목 안내")).toBe("수강신청");
  });

  it("categorizes 등록/장학 related titles", () => {
    expect(categorizeNotice("2026-1학기 등록금 납부 안내")).toBe("등록/장학");
    expect(categorizeNotice("장학금 신청 안내")).toBe("등록/장학");
  });

  it("categorizes 졸업/학위 related titles", () => {
    expect(categorizeNotice("2026학년도 전기 학위논문 제출 안내")).toBe("졸업/학위");
    expect(categorizeNotice("자격시험 응시 안내")).toBe("졸업/학위");
    expect(categorizeNotice("졸업예정자 안내")).toBe("졸업/학위");
  });

  it("categorizes 학사행정 related titles", () => {
    expect(categorizeNotice("휴학 신청 안내")).toBe("학사행정");
    expect(categorizeNotice("복학 절차 안내")).toBe("학사행정");
  });

  it("categorizes 연구/학술 related titles", () => {
    expect(categorizeNotice("학술대회 발표자 모집")).toBe("연구/학술");
    expect(categorizeNotice("연구비 신청 안내")).toBe("연구/학술");
  });

  it("returns 일반 for uncategorized titles", () => {
    expect(categorizeNotice("주차 안내 변경")).toBe("일반");
    expect(categorizeNotice("건물 공사 안내")).toBe("일반");
  });
});

describe("checkRelevance", () => {
  it("marks department-specific notices as relevant", () => {
    const result = checkRelevance("AI헬스케어융합학과 세미나 일정", "AI헬스케어융합학과", "석사");
    expect(result.isRelevant).toBe(true);
    expect(result.relevanceReason).toContain("AI헬스케어융합학과");
  });

  it("marks universal keywords as relevant", () => {
    const result = checkRelevance("수강신청 안내", "AI헬스케어융합학과", "석사");
    expect(result.isRelevant).toBe(true);
    expect(result.relevanceReason).toBe("수강신청 관련");
  });

  it("marks degree-matching notices as relevant", () => {
    const result = checkRelevance("석사과정 졸업 안내", "AI헬스케어융합학과", "석사");
    expect(result.isRelevant).toBe(true);
  });

  it("marks unrelated notices as not relevant", () => {
    const result = checkRelevance("주차장 공사 안내", "AI헬스케어융합학과", "석사");
    expect(result.isRelevant).toBe(false);
  });
});
