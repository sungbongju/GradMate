"use client";

import type { Course } from "@/lib/types";
import { Tag } from "@/components/ui/Tag";
import { Btn } from "@/components/ui/Btn";
import { Edit3, Trash2 } from "lucide-react";

interface CourseItemProps {
  course: Course;
  onEdit: (course: Course) => void;
  onDelete: (id: string) => void;
}

function getCatTagColor(cat: string): "accent" | "default" | "warning" {
  if (cat.includes("필수")) return "accent";
  if (cat === "전공선택") return "default";
  return "warning";
}

function getLeftBarColor(cat: string): string {
  if (cat.includes("필수")) return "var(--accent)";
  if (cat === "전공선택") return "#aaa";
  return "var(--warning)";
}

function getGradeColor(grade: string): string {
  if (grade.startsWith("A")) return "var(--success)";
  if (grade === "P") return "var(--accent)";
  if (grade === "F") return "var(--danger)";
  return "var(--tp)";
}

export function CourseItem({ course, onEdit, onDelete }: CourseItemProps) {
  const c = course;
  const details = [c.prof, c.day && c.time ? `${c.day} ${c.time}` : "", c.loc]
    .filter(Boolean)
    .join(" · ");

  return (
    <div
      style={{ padding: "14px 24px", display: "flex", alignItems: "flex-start", gap: 12 }}
    >
      {/* Left color bar */}
      <div
        style={{
          width: 3,
          height: 40,
          borderRadius: 2,
          background: getLeftBarColor(c.cat),
          flexShrink: 0,
          marginTop: 2,
        }}
      />

      {/* Course info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            marginBottom: 3,
            flexWrap: "wrap",
          }}
        >
          <Tag color={getCatTagColor(c.cat)}>{c.cat}</Tag>
          <span style={{ fontSize: 13, color: "var(--tt)" }}>{c.cr}학점</span>
        </div>
        <p style={{ fontSize: 15, fontWeight: 500 }}>{c.name}</p>
        {details && (
          <p style={{ fontSize: 13, color: "var(--tt)", marginTop: 2 }}>{details}</p>
        )}
      </div>

      {/* Grade + actions */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <span
          style={{
            fontSize: 17,
            fontWeight: 700,
            color: c.grade ? getGradeColor(c.grade) : "var(--tt)",
          }}
        >
          {c.grade || "-"}
        </span>
        <Btn variant="ghost" onClick={() => onEdit(c)}>
          <Edit3 size={15} />
        </Btn>
        <Btn
          variant="ghost"
          onClick={() => {
            if (confirm("삭제할까요?")) onDelete(c.id);
          }}
          style={{ color: "var(--danger)" }}
        >
          <Trash2 size={15} />
        </Btn>
      </div>
    </div>
  );
}
