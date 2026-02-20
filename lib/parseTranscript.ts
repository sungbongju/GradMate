import { gradeSet, catSet } from "./constants";
import type { Course } from "./types";

export function parseTranscript(text: string): Course[] {
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  const courses: Course[] = [];
  let currentSem = "";

  for (const line of lines) {
    // 학기 감지: "2025-2", "2025학년도 2학기", "2025-1학기" 등
    const semMatch = line.match(/(20\d{2})\s*[-학년도\s]*(\d)\s*학?기?/);
    if (semMatch && line.length < 30) {
      currentSem = `${semMatch[1]}-${semMatch[2]}`;
      continue;
    }

    // 탭/여러 공백으로 분리
    const parts =
      line.split(/\t+/).length > 2
        ? line.split(/\t+/)
        : line.split(/\s{2,}/);
    if (parts.length < 3) continue;

    // 성적과 학점 찾기
    let grade = "";
    let cr = 0;
    let name = "";
    let cat = "전공선택";
    let prof = "";
    const found = { gradeIdx: -1, crIdx: -1, catIdx: -1 };

    parts.forEach((p, i) => {
      const pt = p.trim();
      if (gradeSet.has(pt) && found.gradeIdx === -1) found.gradeIdx = i;
      if (/^[1-9]$/.test(pt) && found.crIdx === -1) found.crIdx = i;
      if (catSet.has(pt) && found.catIdx === -1) found.catIdx = i;
    });

    if (found.gradeIdx === -1) continue;

    grade = parts[found.gradeIdx].trim();
    if (grade === "A") grade = "A0";
    if (grade === "B") grade = "B0";
    if (grade === "C") grade = "C0";
    if (grade === "D") grade = "D0";

    if (found.crIdx !== -1) cr = parseInt(parts[found.crIdx].trim());
    if (found.catIdx !== -1) cat = parts[found.catIdx].trim();

    // 과목명: 성적/학점/구분이 아닌 첫 번째 의미 있는 텍스트
    const usedIdx = new Set([found.gradeIdx, found.crIdx, found.catIdx]);
    for (let i = 0; i < parts.length; i++) {
      if (!usedIdx.has(i)) {
        const pt = parts[i].trim();
        if (
          pt.length > 1 &&
          !/^\d+$/.test(pt) &&
          !/^[A-Z]{2,}\d+$/.test(pt)
        ) {
          if (!name) name = pt;
          else if (
            !prof &&
            pt.length >= 2 &&
            pt.length <= 4 &&
            /^[가-힣]+$/.test(pt)
          )
            prof = pt;
        }
      }
    }

    if (!name) continue;
    if (!cr) cr = 3;

    courses.push({
      id: "c" + Date.now() + Math.random().toString(36).slice(2, 6),
      sem: currentSem || "",
      name,
      cr,
      cat,
      grade,
      prof,
      day: "",
      time: "",
      loc: "",
    });
  }
  return courses;
}
