import { describe, it, expect } from "vitest";
import { parseTranscript } from "@/lib/parseTranscript";

describe("parseTranscript", () => {
  it("parses tab-separated transcript with semester header", () => {
    const text = `2025-2
융합연구방법론(AI)\t3\t공통필수\tA+\t박대근
AI응용사례연구Ⅰ\t2\t전공선택\tA0\t정경인`;

    const courses = parseTranscript(text);
    expect(courses).toHaveLength(2);
    expect(courses[0].name).toBe("융합연구방법론(AI)");
    expect(courses[0].cr).toBe(3);
    expect(courses[0].cat).toBe("공통필수");
    expect(courses[0].grade).toBe("A+");
    expect(courses[0].sem).toBe("2025-2");
    expect(courses[1].name).toBe("AI응용사례연구Ⅰ");
    expect(courses[1].grade).toBe("A0");
  });

  it("normalizes single-letter grades (A→A0, B→B0)", () => {
    const text = `2025-1
과목A\t3\t전공선택\tA
과목B\t3\t전공선택\tB`;

    const courses = parseTranscript(text);
    expect(courses[0].grade).toBe("A0");
    expect(courses[1].grade).toBe("B0");
  });

  it("detects Korean semester format", () => {
    const text = `2025학년도 2학기
과목명\t3\t전공선택\tA+`;

    const courses = parseTranscript(text);
    expect(courses[0].sem).toBe("2025-2");
  });

  it("defaults to 3 credits when not specified", () => {
    const text = `2025-1
과목명  전공선택  A+`;

    const courses = parseTranscript(text);
    expect(courses[0].cr).toBe(3);
  });

  it("skips lines without grades", () => {
    const text = `2025-1
이것은 설명입니다
과목명\t3\t전공선택\tA+`;

    const courses = parseTranscript(text);
    expect(courses).toHaveLength(1);
  });

  it("returns empty array for empty input", () => {
    expect(parseTranscript("")).toHaveLength(0);
    expect(parseTranscript("   \n  \n")).toHaveLength(0);
  });

  it("handles P/NP grades", () => {
    const text = `2025-2
인턴십과목\t1\t인턴십\tP`;

    const courses = parseTranscript(text);
    expect(courses).toHaveLength(1);
    expect(courses[0].grade).toBe("P");
  });
});
