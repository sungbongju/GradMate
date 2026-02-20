"use client";

import { useState, useEffect } from "react";
import type { Course } from "@/lib/types";
import { categories, grades, days } from "@/lib/constants";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Btn } from "@/components/ui/Btn";

interface CourseFormModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (course: Omit<Course, "id">) => void;
  initial: Course | null;
  title: string;
}

const defaultForm = {
  sem: "",
  name: "",
  cr: 3,
  cat: "전공선택",
  grade: "",
  prof: "",
  day: "",
  time: "",
  loc: "",
};

export function CourseFormModal({ open, onClose, onSave, initial, title }: CourseFormModalProps) {
  const [f, setF] = useState(initial || defaultForm);

  useEffect(() => {
    if (open && initial) {
      setF({ ...initial });
    } else if (open) {
      setF({ ...defaultForm });
    }
  }, [open, initial]);

  if (!open) return null;

  return (
    <Modal open={true} onClose={onClose} title={title}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Input
          label="학기"
          placeholder="2025-2"
          value={f.sem}
          onChange={(e) => setF({ ...f, sem: e.target.value })}
        />
        <Input
          label="과목명"
          placeholder="과목명 입력"
          value={f.name}
          onChange={(e) => setF({ ...f, name: e.target.value })}
        />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Input
            label="학점"
            type="number"
            min={1}
            max={12}
            value={f.cr}
            onChange={(e) => setF({ ...f, cr: parseInt(e.target.value) || 0 })}
          />
          <Select
            label="구분"
            value={f.cat}
            onChange={(e) => setF({ ...f, cat: e.target.value })}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </Select>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Select
            label="성적"
            value={f.grade}
            onChange={(e) => setF({ ...f, grade: e.target.value })}
          >
            {grades.map((g) => (
              <option key={g} value={g}>
                {g || "미입력"}
              </option>
            ))}
          </Select>
          <Input
            label="교수"
            placeholder="교수명"
            value={f.prof}
            onChange={(e) => setF({ ...f, prof: e.target.value })}
          />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          <Select
            label="요일"
            value={f.day}
            onChange={(e) => setF({ ...f, day: e.target.value })}
          >
            {days.map((d) => (
              <option key={d} value={d}>
                {d || "-"}
              </option>
            ))}
          </Select>
          <Input
            label="시간"
            placeholder="09:00"
            value={f.time}
            onChange={(e) => setF({ ...f, time: e.target.value })}
          />
          <Input
            label="강의실"
            placeholder=""
            value={f.loc}
            onChange={(e) => setF({ ...f, loc: e.target.value })}
          />
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 4 }}>
          <Btn onClick={onClose}>취소</Btn>
          <Btn
            variant="accent"
            onClick={() => {
              if (f.name.trim()) onSave(f);
            }}
          >
            저장
          </Btn>
        </div>
      </div>
    </Modal>
  );
}
