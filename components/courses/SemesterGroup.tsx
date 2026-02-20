"use client";

import type { Course } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { Div } from "@/components/ui/Div";
import { CourseItem } from "./CourseItem";

interface SemesterGroupProps {
  semester: string;
  courses: Course[];
  onEdit: (course: Course) => void;
  onDelete: (id: string) => void;
  className?: string;
}

export function SemesterGroup({ semester, courses, onEdit, onDelete, className }: SemesterGroupProps) {
  const totalCredits = courses.reduce((sum, c) => sum + c.cr, 0);

  return (
    <Card className={className}>
      {/* Semester header */}
      <div style={{ padding: "16px 24px 10px" }}>
        <p style={{ fontSize: 16, fontWeight: 600 }}>{semester}</p>
        <p style={{ fontSize: 14, color: "var(--tt)", marginTop: 1 }}>
          {totalCredits}학점 · {courses.length}과목
        </p>
      </div>
      <Div />

      {/* Course list */}
      {courses.map((c, i) => (
        <div key={c.id}>
          <CourseItem course={c} onEdit={onEdit} onDelete={onDelete} />
          {i < courses.length - 1 && <Div />}
        </div>
      ))}
    </Card>
  );
}
