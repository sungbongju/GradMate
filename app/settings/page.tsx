"use client";

import { useState, useRef } from "react";
import { Edit3, Download, Upload, Trash2, User, Flag, Database } from "lucide-react";
import { useGradStore } from "@/store/useGradStore";
import { Card } from "@/components/ui/Card";
import { Btn } from "@/components/ui/Btn";
import { Tag } from "@/components/ui/Tag";
import { ProfileFormModal } from "@/components/settings/ProfileFormModal";
import { MilestoneModal } from "@/components/settings/MilestoneModal";
import { msLabels, msOptions } from "@/lib/constants";
import type { Milestones } from "@/lib/types";

function msStatusLabel(status: string) {
  return msOptions.find((o) => o.v === status)?.l ?? "미진행";
}

function msStatusColor(status: string) {
  if (status === "done") return "success" as const;
  if (status === "inprog") return "warning" as const;
  return "default" as const;
}

export default function SettingsPage() {
  const { data, updateProfile, updateMilestone, exportJSON, importJSON, resetData } =
    useGradStore();
  const { profile, milestones } = data;

  const [profileOpen, setProfileOpen] = useState(false);
  const [msOpen, setMsOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleDownload = () => {
    const json = exportJSON();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gradmate_backup.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleUpload = () => {
    fileRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = reader.result as string;
      const ok = importJSON(text);
      if (!ok) alert("올바르지 않은 파일입니다.");
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleReset = () => {
    if (confirm("모든 데이터를 초기화하시겠습니까?")) {
      resetData();
    }
  };

  const milestoneKeys: (keyof Milestones)[] = [
    "qualExam",
    "proposal",
    "defense",
    "presentation",
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Profile + Milestones */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Card */}
        <Card className="overflow-hidden fu fu1">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <User size={16} strokeWidth={1.8} className="text-accent" />
              <span className="text-[15px] font-semibold text-tp">프로필</span>
            </div>
            <button
              onClick={() => setProfileOpen(true)}
              className="p-1.5 text-tt bg-transparent border-none cursor-pointer hover:text-tp hover:bg-surface-hover rounded-[var(--rs)] transition-colors"
              aria-label="프로필 편집"
            >
              <Edit3 size={15} />
            </button>
          </div>
          <div className="px-5 py-4 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[16px] font-semibold text-tp">
                {profile.name || "이름 미설정"}
              </span>
              {profile.studentId && (
                <span className="text-[13px] text-tt">({profile.studentId})</span>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[14px] text-ts">{profile.dept} · {profile.degree}</span>
              <span className="text-[13px] text-tt">
                {profile.admYear}년 {profile.admSem === "1" ? "전기" : "후기"} 입학
              </span>
            </div>
          </div>
        </Card>

        {/* Milestones Card */}
        <Card className="overflow-hidden fu fu2">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flag size={16} strokeWidth={1.8} className="text-accent" />
              <span className="text-[15px] font-semibold text-tp">마일스톤</span>
            </div>
            <button
              onClick={() => setMsOpen(true)}
              className="p-1.5 text-tt bg-transparent border-none cursor-pointer hover:text-tp hover:bg-surface-hover rounded-[var(--rs)] transition-colors"
              aria-label="마일스톤 편집"
            >
              <Edit3 size={15} />
            </button>
          </div>
          <div className="px-5 py-4 flex flex-col gap-3">
            {milestoneKeys.map((key) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-[14px] text-ts">{msLabels[key]}</span>
                <Tag color={msStatusColor(milestones[key])}>
                  {msStatusLabel(milestones[key])}
                </Tag>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Data Management */}
      <Card className="overflow-hidden fu fu3">
        <div className="px-5 py-4 border-b border-border flex items-center gap-2">
          <Database size={16} strokeWidth={1.8} className="text-accent" />
          <span className="text-[15px] font-semibold text-tp">데이터 관리</span>
        </div>
        <div className="px-5 py-4 flex flex-wrap gap-3">
          <Btn onClick={handleDownload}>
            <Download size={15} />
            JSON 다운로드
          </Btn>
          <Btn onClick={handleUpload}>
            <Upload size={15} />
            JSON 업로드
          </Btn>
          <Btn variant="danger" onClick={handleReset}>
            <Trash2 size={15} />
            데이터 초기화
          </Btn>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept=".json"
          className="hidden"
          onChange={handleFileChange}
        />
      </Card>

      {/* Footer */}
      <p className="text-[13px] text-tt text-center fu fu4">
        데이터는 이 브라우저에 저장됩니다. JSON으로 백업해두세요.
      </p>

      {/* Modals */}
      <ProfileFormModal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        onSave={(p) => updateProfile(p)}
        initial={profile}
      />
      <MilestoneModal
        open={msOpen}
        onClose={() => setMsOpen(false)}
        milestones={milestones}
        onUpdate={updateMilestone}
      />
    </div>
  );
}
