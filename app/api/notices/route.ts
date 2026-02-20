import { NextResponse } from "next/server";
import { scrapeGradNotices, scrapeGradSchedule } from "@/lib/scraper";
import { categorizeNotice, checkRelevance } from "@/lib/noticeFilter";
import type { Notice, NoticeAPIResponse } from "@/lib/types";

const cache = new Map<string, { data: NoticeAPIResponse; ts: number }>();
const TTL = 5 * 60 * 1000;

function isWithinDays(dateStr: string, days: number): boolean {
  if (!dateStr) return false;
  const d = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  return diff >= 0 && diff <= days * 24 * 60 * 60 * 1000;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const dept = searchParams.get("dept") || "AI헬스케어융합학과";
  const degree = searchParams.get("degree") || "석사";
  const cacheKey = `notices_${dept}_${degree}`;

  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.ts < TTL) {
    return NextResponse.json(cached.data);
  }

  const sources: { name: string; url: string; count: number; status: "ok" | "error" }[] = [];
  const allNotices: Notice[] = [];

  try {
    const gradNotices = await scrapeGradNotices();
    allNotices.push(...gradNotices);
    sources.push({
      name: "대학원 공지사항",
      url: "https://grad.cha.ac.kr/커뮤니티/공지사항/",
      count: gradNotices.length,
      status: "ok",
    });
  } catch {
    sources.push({
      name: "대학원 공지사항",
      url: "https://grad.cha.ac.kr/커뮤니티/공지사항/",
      count: 0,
      status: "error",
    });
  }

  try {
    const schedules = await scrapeGradSchedule();
    allNotices.push(...schedules);
    sources.push({
      name: "학사일정",
      url: "https://grad.cha.ac.kr/커뮤니티/schedule-list/",
      count: schedules.length,
      status: "ok",
    });
  } catch {
    sources.push({
      name: "학사일정",
      url: "https://grad.cha.ac.kr/커뮤니티/schedule-list/",
      count: 0,
      status: "error",
    });
  }

  const processed = allNotices.map((n) => ({
    ...n,
    category: n.category === "일반" ? categorizeNotice(n.title) : n.category,
    isNew: isWithinDays(n.date, 7),
    ...checkRelevance(n.title, dept, degree),
  }));

  processed.sort((a, b) => {
    if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const response: NoticeAPIResponse = {
    notices: processed,
    meta: {
      total: processed.length,
      updatedAt: new Date().toISOString(),
      sources,
    },
  };

  cache.set(cacheKey, { data: response, ts: Date.now() });

  return NextResponse.json(response);
}
