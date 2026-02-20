import { gradeSet, catMap } from "./constants";
import type { Course } from "./types";

export function parseExcel(arrayBuffer: ArrayBuffer): Course[] {
  // XLSX is loaded globally in the browser or imported
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const XLSX = require("xlsx");
  const wb = XLSX.read(arrayBuffer, { type: "array" });
  const courses: Course[] = [];

  const nameKeys = ["과목명", "교과목명", "교과목", "과목", "subject", "coursename", "course_name"];
  const crKeys = ["학점", "credits", "credit", "이수학점"];
  const gradeKeys = ["성적", "등급", "grade", "평점", "학점등급"];
  const catKeys = ["이수구분", "구분", "영역", "category", "type", "이수"];
  const semKeys = ["학기", "학년도", "semester", "year", "년도/학기", "수강학기"];
  const profKeys = ["담당교수", "교수", "교수명", "교원", "professor", "instructor"];
  const codeKeys = ["과목코드", "학수번호", "코드", "교과목번호", "code", "course_code"];

  const findCol = (row: string[], keys: string[]): number => {
    for (let c = 0; c < row.length; c++) {
      const v = String(row[c]).replace(/\s/g, "").toLowerCase();
      for (const k of keys) {
        if (v.includes(k.toLowerCase())) return c;
      }
    }
    return -1;
  };

  for (const sheetName of wb.SheetNames) {
    const ws = wb.Sheets[sheetName];
    const rows: string[][] = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" });
    if (rows.length < 2) continue;

    let headerIdx = -1;
    let colMap = { name: -1, cr: -1, grade: -1, cat: -1, sem: -1, prof: -1, code: -1 };

    for (let r = 0; r < Math.min(rows.length, 10); r++) {
      const row = rows[r].map((c) => String(c).trim());
      const nameCol = findCol(row, nameKeys);
      if (nameCol !== -1) {
        headerIdx = r;
        colMap = {
          name: nameCol,
          cr: findCol(row, crKeys),
          grade: findCol(row, gradeKeys),
          cat: findCol(row, catKeys),
          sem: findCol(row, semKeys),
          prof: findCol(row, profKeys),
          code: findCol(row, codeKeys),
        };
        break;
      }
    }

    if (headerIdx === -1) {
      headerIdx = 0;
      if (rows.length >= 2) {
        const sampleRow = rows[1].map((c) => String(c).trim());
        let longestIdx = 0;
        let longestLen = 0;
        sampleRow.forEach((v, i) => {
          if (v.length > longestLen && isNaN(Number(v))) {
            longestLen = v.length;
            longestIdx = i;
          }
        });
        colMap = { name: longestIdx, cr: -1, grade: -1, cat: -1, sem: -1, prof: -1, code: -1 };
      }
    }

    for (let r = headerIdx + 1; r < rows.length; r++) {
      const row = rows[r].map((c) => String(c).trim());
      if (row.every((c) => !c)) continue;

      const name = colMap.name !== -1 ? row[colMap.name] : "";
      if (!name || name.length < 2) continue;

      let cr = colMap.cr !== -1 ? parseInt(row[colMap.cr]) : 0;
      if (!cr || isNaN(cr)) cr = 3;

      let grade = colMap.grade !== -1 ? row[colMap.grade] : "";
      grade = grade.trim();
      if (grade === "A") grade = "A0";
      if (grade === "B") grade = "B0";
      if (grade === "C") grade = "C0";
      if (grade === "D") grade = "D0";
      if (!gradeSet.has(grade)) grade = "";

      let cat = colMap.cat !== -1 ? row[colMap.cat] : "전공선택";
      cat = catMap[cat] || "전공선택";

      let sem = colMap.sem !== -1 ? row[colMap.sem] : "";
      if (sem) {
        const semMatch = sem.match(/(20\d{2})\s*[-/학년도\s]*(\d)/);
        if (semMatch) sem = `${semMatch[1]}-${semMatch[2]}`;
      }

      const prof = colMap.prof !== -1 ? row[colMap.prof] : "";

      courses.push({
        id: "c" + Date.now() + Math.random().toString(36).slice(2, 6),
        sem,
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
  }
  return courses;
}
