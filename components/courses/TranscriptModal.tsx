"use client";

import { useState, useEffect, useRef } from "react";
import type { Course } from "@/lib/types";
import { categories, grades } from "@/lib/constants";
import { parseTranscript } from "@/lib/parseTranscript";
import { parseExcel } from "@/lib/parseExcel";
import { Modal } from "@/components/ui/Modal";
import { Btn } from "@/components/ui/Btn";
import { Tag } from "@/components/ui/Tag";
import { Plus, Trash2 } from "lucide-react";

interface TranscriptModalProps {
  open: boolean;
  onClose: () => void;
  onImport: (courses: Course[]) => void;
}

export function TranscriptModal({ open, onClose, onImport }: TranscriptModalProps) {
  const [text, setText] = useState("");
  const [preview, setPreview] = useState<Course[]>([]);
  const [step, setStep] = useState<"input" | "preview">("input");
  const [mode, setMode] = useState<"excel" | "text">("excel");
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");
  const excelRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setText("");
      setPreview([]);
      setStep("input");
      setMode("excel");
      setLoading(false);
      setFileName("");
    }
  }, [open]);

  const handleParse = () => {
    const parsed = parseTranscript(text);
    if (parsed.length === 0) {
      alert("인식된 과목이 없습니다. 형식을 확인해주세요.");
      return;
    }
    setPreview(parsed);
    setStep("preview");
  };

  const handleExcel = (e: React.ChangeEvent<HTMLInputElement> | { target: { files: File[]; value: string } }) => {
    const files = e.target.files;
    const file = files ? files[0] : null;
    if (!file) return;
    setFileName(file.name);
    setLoading(true);

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = parseExcel(ev.target?.result as ArrayBuffer);
        if (parsed.length === 0) {
          alert(
            "인식된 과목이 없습니다. 엑셀 형식을 확인해주세요.\n\n과목명, 학점, 성적 등의 열이 포함되어야 합니다."
          );
          setLoading(false);
          return;
        }
        setPreview(parsed);
        setStep("preview");
      } catch (err) {
        alert("엑셀 파일을 읽을 수 없습니다.\n" + (err as Error).message);
      }
      setLoading(false);
    };
    reader.readAsArrayBuffer(file);

    // Reset input value
    if ("value" in e.target && e.target instanceof HTMLInputElement) {
      e.target.value = "";
    }
  };

  const handleImport = () => {
    onImport(preview);
    onClose();
  };

  const removeFromPreview = (idx: number) => {
    setPreview((p) => p.filter((_, i) => i !== idx));
  };

  const updatePreviewField = (idx: number, field: keyof Course, value: string) => {
    setPreview((p) =>
      p.map((c, i) =>
        i === idx ? { ...c, [field]: field === "cr" ? parseInt(value) || 0 : value } : c
      )
    );
  };

  if (!open) return null;

  return (
    <Modal open={true} onClose={onClose} title="성적표 가져오기">
      {step === "input" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Mode tabs */}
          <div
            style={{
              display: "flex",
              gap: 0,
              borderRadius: "var(--rs)",
              overflow: "hidden",
              border: "1px solid var(--border)",
            }}
          >
            {[
              { id: "excel" as const, l: "엑셀" },
              { id: "text" as const, l: "텍스트" },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                style={{
                  flex: 1,
                  padding: "9px 0",
                  fontSize: 14,
                  fontWeight: mode === m.id ? 600 : 400,
                  background: mode === m.id ? "var(--al)" : "var(--surface)",
                  color: mode === m.id ? "var(--accent)" : "var(--ts)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all .15s",
                }}
              >
                {m.l}
              </button>
            ))}
          </div>

          {mode === "excel" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <p style={{ fontSize: 14, color: "var(--ts)", lineHeight: 1.6 }}>
                학교 포털에서 다운로드한 성적표 엑셀 파일(.xlsx, .xls, .csv)을 업로드하세요.
                <br />
                과목명, 학점, 성적 열을 자동으로 인식합니다.
              </p>
              <div
                onClick={() => excelRef.current?.click()}
                style={{
                  border: "2px dashed var(--border)",
                  borderRadius: "var(--r)",
                  padding: "40px 24px",
                  textAlign: "center",
                  cursor: "pointer",
                  background: "var(--bg)",
                  transition: "border-color .15s",
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.currentTarget.style.borderColor = "var(--accent)";
                }}
                onDragLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.currentTarget.style.borderColor = "var(--border)";
                  const f = e.dataTransfer.files[0];
                  if (f) {
                    handleExcel({
                      target: { files: [f], value: "" },
                    });
                  }
                }}
              >
                {loading ? (
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 500, color: "var(--accent)" }}>
                      분석 중...
                    </p>
                    <p style={{ fontSize: 14, color: "var(--tt)", marginTop: 4 }}>
                      엑셀 파일을 읽고 있습니다
                    </p>
                  </div>
                ) : fileName ? (
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 500, color: "var(--success)" }}>
                      {fileName}
                    </p>
                    <p style={{ fontSize: 14, color: "var(--tt)", marginTop: 4 }}>
                      다른 파일을 선택하려면 클릭하세요
                    </p>
                  </div>
                ) : (
                  <div>
                    <p style={{ fontSize: 24, marginBottom: 8 }}>📊</p>
                    <p style={{ fontSize: 14, fontWeight: 500, color: "var(--tp)" }}>
                      엑셀 파일을 여기에 놓거나 클릭
                    </p>
                    <p style={{ fontSize: 14, color: "var(--tt)", marginTop: 4 }}>
                      .xlsx, .xls, .csv, .tsv 지원
                    </p>
                  </div>
                )}
                <input
                  ref={excelRef}
                  type="file"
                  accept=".xlsx,.xls,.csv,.tsv"
                  onChange={handleExcel}
                  style={{ display: "none" }}
                />
              </div>
              <div
                style={{
                  background: "#f8f8f8",
                  borderRadius: 8,
                  padding: 12,
                  border: "1px solid var(--border)",
                }}
              >
                <p
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "var(--tt)",
                    marginBottom: 6,
                  }}
                >
                  엑셀 파일 다운로드 방법
                </p>
                <p style={{ fontSize: 13, color: "var(--ts)", lineHeight: 1.7 }}>
                  1. 학교 포털 &rarr; 성적조회/이수현황
                  <br />
                  2. 엑셀 다운로드 버튼 클릭
                  <br />
                  3. 다운로드된 파일을 여기에 업로드
                </p>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <p style={{ fontSize: 14, color: "var(--ts)", lineHeight: 1.6 }}>
                학교 포털에서 성적표를 복사하여 아래에 붙여넣으세요.
                <br />
                탭 또는 공백으로 구분된 텍스트를 자동으로 인식합니다.
              </p>
              <div
                style={{
                  background: "#f8f8f8",
                  borderRadius: 8,
                  padding: 12,
                  border: "1px solid var(--border)",
                }}
              >
                <p
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "var(--tt)",
                    marginBottom: 6,
                  }}
                >
                  지원 형식 예시
                </p>
                <pre
                  style={{
                    fontSize: 12,
                    color: "var(--ts)",
                    lineHeight: 1.6,
                    whiteSpace: "pre-wrap",
                    margin: 0,
                  }}
                >
                  {`2025-2학기
융합연구방법론(AI)  3  공통필수  A+
AI응용사례연구Ⅰ  2  전공선택  A0  정경인
의료인공지능  3  공통필수  A0  조백환`}
                </pre>
              </div>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="성적표를 여기에 붙여넣으세요..."
                style={{
                  width: "100%",
                  minHeight: 200,
                  padding: 12,
                  border: "1px solid var(--border)",
                  borderRadius: "var(--rs)",
                  fontSize: 14,
                  outline: "none",
                  background: "var(--bg)",
                  resize: "vertical",
                  lineHeight: 1.6,
                  fontFamily: "monospace",
                }}
              />
              <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                <Btn onClick={onClose}>취소</Btn>
                <Btn variant="accent" onClick={handleParse} disabled={!text.trim()}>
                  분석하기
                </Btn>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Preview step */
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <p style={{ fontSize: 13, fontWeight: 600 }}>{preview.length}개 과목 인식됨</p>
            <Btn
              variant="ghost"
              onClick={() => {
                setStep("input");
                setFileName("");
                setPreview([]);
              }}
            >
              &larr; 다시 입력
            </Btn>
          </div>
          <p style={{ fontSize: 13, color: "var(--tt)" }}>
            과목 정보를 확인하고 필요시 수정하세요. 잘못된 항목은 삭제할 수 있습니다.
          </p>

          <div
            style={{
              maxHeight: 400,
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            {preview.map((c, i) => (
              <div
                key={i}
                style={{
                  padding: "10px 12px",
                  background: "var(--bg)",
                  borderRadius: "var(--rs)",
                  border: "1px solid var(--border)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 6,
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        marginBottom: 2,
                        flexWrap: "wrap",
                      }}
                    >
                      <Tag color={c.cat.includes("필수") ? "accent" : "default"}>
                        {c.cat}
                      </Tag>
                      <span style={{ fontSize: 13, color: "var(--tt)" }}>{c.cr}학점</span>
                      {c.sem && (
                        <span style={{ fontSize: 13, color: "var(--tt)" }}>{c.sem}</span>
                      )}
                    </div>
                    <p style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</p>
                    {c.prof && (
                      <p style={{ fontSize: 13, color: "var(--tt)", marginTop: 1 }}>
                        {c.prof}
                      </p>
                    )}
                  </div>
                  <span
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: c.grade?.startsWith("A")
                        ? "var(--success)"
                        : c.grade === "P"
                          ? "var(--accent)"
                          : "var(--tp)",
                      flexShrink: 0,
                    }}
                  >
                    {c.grade || "-"}
                  </span>
                  <button
                    onClick={() => removeFromPreview(i)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "var(--danger)",
                      padding: 4,
                      flexShrink: 0,
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                {/* Inline editing */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 70px 100px 80px",
                    gap: 6,
                  }}
                >
                  <input
                    value={c.sem}
                    onChange={(e) => updatePreviewField(i, "sem", e.target.value)}
                    placeholder="학기"
                    style={{
                      padding: "4px 8px",
                      border: "1px solid var(--border)",
                      borderRadius: 4,
                      fontSize: 13,
                      outline: "none",
                      background: "var(--surface)",
                    }}
                  />
                  <input
                    type="number"
                    value={c.cr}
                    onChange={(e) => updatePreviewField(i, "cr", e.target.value)}
                    style={{
                      padding: "4px 8px",
                      border: "1px solid var(--border)",
                      borderRadius: 4,
                      fontSize: 13,
                      outline: "none",
                      background: "var(--surface)",
                      width: "100%",
                    }}
                  />
                  <select
                    value={c.cat}
                    onChange={(e) => updatePreviewField(i, "cat", e.target.value)}
                    style={{
                      padding: "4px 6px",
                      border: "1px solid var(--border)",
                      borderRadius: 4,
                      fontSize: 13,
                      outline: "none",
                      background: "var(--surface)",
                    }}
                  >
                    {categories.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                  <select
                    value={c.grade}
                    onChange={(e) => updatePreviewField(i, "grade", e.target.value)}
                    style={{
                      padding: "4px 6px",
                      border: "1px solid var(--border)",
                      borderRadius: 4,
                      fontSize: 13,
                      outline: "none",
                      background: "var(--surface)",
                    }}
                  >
                    {grades.map((g) => (
                      <option key={g} value={g}>
                        {g || "미입력"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>

          {preview.length === 0 && (
            <p
              style={{
                textAlign: "center",
                color: "var(--tt)",
                fontSize: 13,
                padding: 20,
              }}
            >
              모든 과목이 제거되었습니다.
            </p>
          )}

          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <Btn onClick={onClose}>취소</Btn>
            <Btn
              variant="accent"
              onClick={handleImport}
              disabled={preview.length === 0}
            >
              <Plus size={14} />
              {preview.length}개 과목 추가
            </Btn>
          </div>
        </div>
      )}
    </Modal>
  );
}
