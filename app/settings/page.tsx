"use client";

import { useState, useRef } from "react";
import { Edit3, Download, Upload, Trash2 } from "lucide-react";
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
    <>
      <h2 className="text-[16px] font-semibold mb-4 fu">설정</h2>

      {/* Profile Card */}
      <Card
        className="p-4 mb-3 fu fu1 cursor-pointer relative"
        onClick={() => setProfileOpen(true)}
      >
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-0.5">
            <span className="text-[14px] font-semibold text-tp">
              {profile.name || "이름 미설정"}
              {profile.studentId && (
                <span className="text-tt font-normal text-[12px] ml-1">
                  ({profile.studentId})
                </span>
              )}
            </span>
            <span className="text-[12px] text-ts">{profile.dept}</span>
            <span className="text-[12px] text-ts">{profile.degree}</span>
            <span className="text-[12px] text-tt">
              {profile.admYear}년 {profile.admSem === "1" ? "전기" : "후기"} 입학
            </span>
          </div>
          <button
            className="p-1.5 text-tt bg-transparent border-none cursor-pointer"
            aria-label="프로필 편집"
          >
            <Edit3 size={16} />
          </button>
        </div>
      </Card>

      {/* Milestones Card */}
      <Card
        className="p-4 mb-3 fu fu2 cursor-pointer relative"
        onClick={() => setMsOpen(true)}
      >
        <div className="flex items-start justify-between mb-2">
          <span className="text-[13px] font-semibold text-tp">마일스톤</span>
          <button
            className="p-1.5 text-tt bg-transparent border-none cursor-pointer"
            aria-label="마일스톤 편집"
          >
            <Edit3 size={16} />
          </button>
        </div>
        <div className="flex flex-col gap-1.5">
          {milestoneKeys.map((key) => (
            <div key={key} className="flex items-center justify-between">
              <span className="text-[12px] text-ts">{msLabels[key]}</span>
              <Tag color={msStatusColor(milestones[key])}>
                {msStatusLabel(milestones[key])}
              </Tag>
            </div>
          ))}
        </div>
      </Card>

      {/* Data Management Card */}
      <Card className="p-4 mb-3 fu fu3">
        <span className="text-[13px] font-semibold text-tp block mb-3">
          데이터 관리
        </span>
        <div className="flex flex-col gap-2">
          <Btn onClick={handleDownload}>
            <Download size={14} />
            JSON 다운로드
          </Btn>
          <Btn onClick={handleUpload}>
            <Upload size={14} />
            JSON 업로드
          </Btn>
          <Btn variant="danger" onClick={handleReset}>
            <Trash2 size={14} />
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

      {/* Footer note */}
      <p className="text-[11px] text-tt text-center mt-4 fu fu4">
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
    </>
  );
}
