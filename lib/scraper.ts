import * as cheerio from "cheerio";
import type { Notice } from "./types";

const GRAD_NOTICE_URL =
  "https://grad.cha.ac.kr/%ec%bb%a4%eb%ae%a4%eb%8b%88%ed%8b%b0/%ea%b3%b5%ec%a7%80%ec%82%ac%ed%95%ad/";
const GRAD_SCHEDULE_URL =
  "https://grad.cha.ac.kr/%ec%bb%a4%eb%ae%a4%eb%8b%88%ed%8b%b0/schedule-list/";

const FETCH_OPTIONS: RequestInit = {
  headers: {
    "User-Agent": "GradMate/1.0 (CHA University Student Project)",
    Accept: "text/html,application/xhtml+xml",
    "Accept-Language": "ko-KR,ko;q=0.9",
  },
  signal: AbortSignal.timeout(10000),
};

export async function scrapeGradNotices(): Promise<Notice[]> {
  const res = await fetch(GRAD_NOTICE_URL, FETCH_OPTIONS);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const html = await res.text();
  const $ = cheerio.load(html);
  const notices: Notice[] = [];

  // Pattern 1: Table-based board
  $("table.board-table tbody tr, table.kboard-list tbody tr").each((i, el) => {
    const $row = $(el);
    const title = $row.find("td.title a, td.kboard-title a").text().trim();
    const date = $row.find("td.date, td.kboard-date").text().trim();
    const href =
      $row.find("td.title a, td.kboard-title a").attr("href") || "";
    const isPinned =
      $row.hasClass("notice") || $row.find(".pin, .notice-icon").length > 0;

    if (title) {
      notices.push({
        id: `grad-${i}`,
        title,
        date: normalizeDate(date),
        source: "대학원",
        category: "일반",
        url: resolveUrl(href, GRAD_NOTICE_URL),
        isNew: false,
        isRelevant: false,
        isPinned,
      });
    }
  });

  // Pattern 2: WordPress article/post list
  if (notices.length === 0) {
    $("article, .post, .board-item, .notice-item, .list-item").each(
      (i, el) => {
        const $item = $(el);
        const title = $item
          .find("h2 a, h3 a, .entry-title a, .title a, a.title")
          .text()
          .trim();
        const date = $item
          .find("time, .date, .entry-date, .posted-on")
          .text()
          .trim();
        const href =
          $item
            .find("h2 a, h3 a, .entry-title a, .title a, a.title")
            .attr("href") || "";

        if (title) {
          notices.push({
            id: `grad-${i}`,
            title,
            date: normalizeDate(date),
            source: "대학원",
            category: "일반",
            url: resolveUrl(href, GRAD_NOTICE_URL),
            isNew: false,
            isRelevant: false,
            isPinned: false,
          });
        }
      }
    );
  }

  // Pattern 3: Fallback - extract links
  if (notices.length === 0) {
    $("a").each((i, el) => {
      const $a = $(el);
      const href = $a.attr("href") || "";
      const text = $a.text().trim();
      if (
        href.includes("grad.cha.ac.kr") &&
        text.length > 10 &&
        !text.includes("메뉴")
      ) {
        notices.push({
          id: `grad-fallback-${i}`,
          title: text,
          date: "",
          source: "대학원",
          category: "일반",
          url: href,
          isNew: false,
          isRelevant: false,
          isPinned: false,
        });
      }
    });
  }

  return notices;
}

export async function scrapeGradSchedule(): Promise<Notice[]> {
  const res = await fetch(GRAD_SCHEDULE_URL, FETCH_OPTIONS);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const html = await res.text();
  const $ = cheerio.load(html);
  const notices: Notice[] = [];

  $("table tr, .schedule-item, .calendar-item, li").each((i, el) => {
    const text = $(el).text().trim();
    const dateMatch = text.match(/(20\d{2})[.\-/](\d{1,2})[.\-/](\d{1,2})/);

    if (dateMatch && text.length > 15) {
      const date = `${dateMatch[1]}-${dateMatch[2].padStart(2, "0")}-${dateMatch[3].padStart(2, "0")}`;
      const title = text
        .replace(dateMatch[0], "")
        .trim()
        .split("\n")[0]
        .trim();

      if (title.length > 3) {
        notices.push({
          id: `schedule-${i}`,
          title,
          date,
          source: "학사일정",
          category: "학사행정",
          url: GRAD_SCHEDULE_URL,
          isNew: false,
          isRelevant: true,
          isPinned: false,
        });
      }
    }
  });

  return notices;
}

function normalizeDate(raw: string): string {
  const clean = raw.trim();

  const m1 = clean.match(/(20\d{2})[.\-/](\d{1,2})[.\-/](\d{1,2})/);
  if (m1)
    return `${m1[1]}-${m1[2].padStart(2, "0")}-${m1[3].padStart(2, "0")}`;

  const m2 = clean.match(/(20\d{2})년\s*(\d{1,2})월\s*(\d{1,2})일/);
  if (m2)
    return `${m2[1]}-${m2[2].padStart(2, "0")}-${m2[3].padStart(2, "0")}`;

  const m3 = clean.match(/(\d{1,2})[.\-/](\d{1,2})/);
  if (m3) {
    const year = new Date().getFullYear();
    return `${year}-${m3[1].padStart(2, "0")}-${m3[2].padStart(2, "0")}`;
  }

  return "";
}

function resolveUrl(href: string, base: string): string {
  if (!href) return base;
  if (href.startsWith("http")) return href;
  try {
    return new URL(href, base).toString();
  } catch {
    return base;
  }
}
