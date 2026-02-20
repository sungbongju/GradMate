"use client";

import { useState, useRef, useEffect } from "react";
import { X, Send } from "lucide-react";

interface ContextData {
  totalCr: number;
  reqCredits: number;
  semCount: number;
  reqSemesters: number;
  gpa: number;
}

interface Message {
  role: "ai" | "user";
  text: string;
}

interface ChatBotProps {
  onClose: () => void;
  contextData: ContextData;
}

const quickActions = [
  "졸업 요건이 뭔가요?",
  "자격시험 안내",
  "학점 현황",
  "수강신청 방법",
];

function respond(q: string, ctx: ContextData): string {
  const lower = q.toLowerCase();

  if (lower.includes("졸업") || lower.includes("요건")) {
    return `졸업 요건 안내입니다.\n\n- 이수학점: ${ctx.reqCredits}학점 이상\n- 등록학기: ${ctx.reqSemesters}학기 이상\n- 평점평균: 일정 기준 이상 유지\n- 자격시험(종합시험) 합격\n- 학위논문 본심사 합격\n- 학술발표 1편 이상\n\n현재 ${ctx.totalCr}/${ctx.reqCredits}학점을 이수하셨습니다.`;
  }

  if (lower.includes("자격시험")) {
    return "자격시험(종합시험)은 석사·박사 과정 학생이 졸업 전 반드시 합격해야 하는 시험입니다.\n\n- 보통 2~3학기 이후 응시 가능\n- 전공 관련 과목에서 출제\n- 불합격 시 재응시 가능\n\n자세한 일정은 학과 사무실에 문의하세요.";
  }

  if (lower.includes("학술발표")) {
    return "학술발표는 졸업 전 1편 이상의 학술대회 발표 또는 논문 게재가 필요합니다.\n\n- 국내·국제 학술대회 모두 인정\n- 학술지 논문 게재도 인정\n- 지도교수 확인 필요\n\n학과별 세부 기준이 다를 수 있으니 확인하세요.";
  }

  if (lower.includes("학점")) {
    const remain = Math.max(ctx.reqCredits - ctx.totalCr, 0);
    return `현재 학점 현황입니다.\n\n- 이수학점: ${ctx.totalCr}학점\n- 필요학점: ${ctx.reqCredits}학점\n- 남은학점: ${remain}학점\n- 현재 GPA: ${ctx.gpa}\n- 등록학기: ${ctx.semCount}/${ctx.reqSemesters}학기`;
  }

  if (lower.includes("수강신청") || lower.includes("수강")) {
    return "수강신청 안내입니다.\n\n- 매 학기 초 정해진 기간에 수강신청\n- 대학원 포탈에서 온라인으로 진행\n- 지도교수 승인 필요한 과목 확인\n- 학점 초과 신청 시 별도 승인 필요\n\n정확한 일정은 학사일정을 확인하세요.";
  }

  if (lower.includes("연구지도")) {
    return "연구지도 안내입니다.\n\n- 매 학기 연구지도 과목 등록 필요\n- 지도교수와 정기적 면담 진행\n- 연구 진행 상황 보고\n- P/NP로 평가\n\n자세한 사항은 지도교수님께 문의하세요.";
  }

  return "해당 질문은 학과 사무실에 문의해 주세요.";
}

export function ChatBot({ onClose, contextData }: ChatBotProps) {
  const [msgs, setMsgs] = useState<Message[]>([
    {
      role: "ai",
      text: "안녕하세요! GradMate 도우미입니다.\n졸업요건에 대해 궁금한 점을 물어보세요.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isComposing, setIsComposing] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: Message = { role: "user", text: trimmed };
    const aiMsg: Message = { role: "ai", text: respond(trimmed, contextData) };

    setMsgs((prev) => [...prev, userMsg, aiMsg]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && e.keyCode !== 229 && !isComposing) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="fixed bottom-[72px] right-4 z-50 w-[calc(100vw-32px)] max-w-[400px] max-h-[70vh] bg-surface border border-border rounded-[var(--r)] shadow-lg flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-black text-white rounded-t-[var(--r)]">
        <span className="text-[14px] font-semibold">GradMate 도우미</span>
        <button
          onClick={onClose}
          className="bg-transparent border-none cursor-pointer text-white p-1"
          aria-label="채팅 닫기"
        >
          <X size={18} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-2 min-h-[200px]">
        {msgs.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] px-3 py-2 rounded-[8px] text-[13px] leading-[1.5] whitespace-pre-wrap ${
                msg.role === "user"
                  ? "bg-accent text-white"
                  : "bg-[#f0f0f0] text-tp"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Quick actions */}
      <div className="px-4 pb-2 flex flex-wrap gap-1.5">
        {quickActions.map((action) => (
          <button
            key={action}
            onClick={() => sendMessage(action)}
            className="px-2.5 py-1 bg-[#f0f0f0] border border-border rounded-full text-[11px] text-ts cursor-pointer hover:bg-[#e5e5e5] transition-colors"
          >
            {action}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 px-4 py-3 border-t border-border">
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onCompositionStart={() => setIsComposing(true)}
          onCompositionEnd={() => setIsComposing(false)}
          placeholder="질문을 입력하세요..."
          className="flex-1 py-2 px-3 border border-border rounded-[var(--rs)] text-[13px] outline-none bg-bg"
        />
        <button
          onClick={() => sendMessage(input)}
          className="p-2 bg-accent border-none rounded-[var(--rs)] cursor-pointer text-white flex items-center justify-center"
          aria-label="전송"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
