import { describe, it, expect, beforeEach } from "vitest";
import { useGradStore } from "@/store/useGradStore";
import { defaultData } from "@/lib/constants";

describe("useGradStore", () => {
  beforeEach(() => {
    useGradStore.setState({ data: JSON.parse(JSON.stringify(defaultData)) });
  });

  it("initializes with default data", () => {
    const { data } = useGradStore.getState();
    expect(data.version).toBe(1);
    expect(data.courses).toHaveLength(5);
    expect(data.profile.dept).toBe("AI헬스케어융합학과");
  });

  it("updates profile", () => {
    useGradStore.getState().updateProfile({ name: "홍길동", studentId: "2025001" });
    const { data } = useGradStore.getState();
    expect(data.profile.name).toBe("홍길동");
    expect(data.profile.studentId).toBe("2025001");
    expect(data.profile.dept).toBe("AI헬스케어융합학과"); // unchanged
  });

  it("adds a course", () => {
    const newCourse = {
      id: "c999",
      sem: "2026-1",
      name: "새로운 과목",
      cr: 3,
      cat: "전공선택",
      grade: "",
      prof: "",
      day: "",
      time: "",
      loc: "",
    };
    useGradStore.getState().addCourse(newCourse);
    const { data } = useGradStore.getState();
    expect(data.courses).toHaveLength(6);
    expect(data.courses[5].name).toBe("새로운 과목");
  });

  it("updates a course", () => {
    useGradStore.getState().updateCourse("c1", { grade: "B+", prof: "새교수" });
    const { data } = useGradStore.getState();
    const c1 = data.courses.find((c) => c.id === "c1");
    expect(c1?.grade).toBe("B+");
    expect(c1?.prof).toBe("새교수");
    expect(c1?.name).toBe("융합연구방법론(AI)"); // unchanged
  });

  it("deletes a course", () => {
    useGradStore.getState().deleteCourse("c1");
    const { data } = useGradStore.getState();
    expect(data.courses).toHaveLength(4);
    expect(data.courses.find((c) => c.id === "c1")).toBeUndefined();
  });

  it("imports courses with duplicate prevention", () => {
    const newCourses = [
      { id: "new1", sem: "2025-2", name: "융합연구방법론(AI)", cr: 3, cat: "공통필수", grade: "A+", prof: "", day: "", time: "", loc: "" }, // duplicate
      { id: "new2", sem: "2026-1", name: "새과목", cr: 3, cat: "전공선택", grade: "A0", prof: "", day: "", time: "", loc: "" }, // new
    ];
    useGradStore.getState().importCourses(newCourses);
    const { data } = useGradStore.getState();
    expect(data.courses).toHaveLength(6); // 5 + 1 new (1 duplicate excluded)
  });

  it("updates milestone status", () => {
    useGradStore.getState().updateMilestone("qualExam", "done");
    const { data } = useGradStore.getState();
    expect(data.milestones.qualExam).toBe("done");
    expect(data.milestones.proposal).toBe("none"); // unchanged
  });

  it("exports and imports JSON", () => {
    const json = useGradStore.getState().exportJSON();
    const parsed = JSON.parse(json);
    expect(parsed.version).toBe(1);
    expect(parsed.courses).toHaveLength(5);

    // Modify state, then import back
    useGradStore.getState().deleteCourse("c1");
    expect(useGradStore.getState().data.courses).toHaveLength(4);

    const success = useGradStore.getState().importJSON(json);
    expect(success).toBe(true);
    expect(useGradStore.getState().data.courses).toHaveLength(5);
  });

  it("rejects invalid JSON import", () => {
    const success = useGradStore.getState().importJSON("not valid json");
    expect(success).toBe(false);
  });

  it("resets data to default", () => {
    useGradStore.getState().updateProfile({ name: "test" });
    useGradStore.getState().resetData();
    const { data } = useGradStore.getState();
    expect(data.profile.name).toBe("");
    expect(data.courses).toHaveLength(5);
  });
});
