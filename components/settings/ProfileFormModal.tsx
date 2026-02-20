"use client";

import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Btn } from "@/components/ui/Btn";
import { departments, degreeOptions } from "@/lib/constants";
import type { Profile } from "@/lib/types";

interface ProfileFormModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (profile: Profile) => void;
  initial: Profile;
}

export function ProfileFormModal({
  open,
  onClose,
  onSave,
  initial,
}: ProfileFormModalProps) {
  const [form, setForm] = useState<Profile>(initial);

  useEffect(() => {
    if (open) setForm(initial);
  }, [open, initial]);

  const set = (key: keyof Profile, value: string | number) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSave = () => {
    onSave(form);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="프로필 편집">
      <div className="flex flex-col gap-3">
        <Input
          label="학번"
          value={form.studentId}
          onChange={(e) => set("studentId", e.target.value)}
          placeholder="예: 20251234"
        />
        <Input
          label="이름"
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="이름"
        />
        <Select
          label="학과"
          value={form.dept}
          onChange={(e) => set("dept", e.target.value)}
        >
          {departments.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </Select>
        <Select
          label="학위과정"
          value={form.degree}
          onChange={(e) => set("degree", e.target.value)}
        >
          {degreeOptions.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </Select>
        <div className="flex gap-2">
          <Input
            label="입학년도"
            value={form.admYear}
            onChange={(e) => set("admYear", e.target.value)}
            placeholder="2025"
          />
          <Select
            label="입학학기"
            value={form.admSem}
            onChange={(e) => set("admSem", e.target.value)}
          >
            <option value="1">전기</option>
            <option value="2">후기</option>
          </Select>
        </div>
        <Input
          label="필수 이수학점"
          type="number"
          value={form.reqCredits}
          onChange={(e) => set("reqCredits", Number(e.target.value))}
        />
        <Input
          label="필수 등록학기"
          type="number"
          value={form.reqSemesters}
          onChange={(e) => set("reqSemesters", Number(e.target.value))}
        />
        <Input
          label="최소 평점"
          type="number"
          step={0.1}
          value={form.reqGpa}
          onChange={(e) => set("reqGpa", Number(e.target.value))}
        />
        <Btn variant="accent" onClick={handleSave} style={{ marginTop: 8 }}>
          저장
        </Btn>
      </div>
    </Modal>
  );
}
