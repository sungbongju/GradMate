"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { ChatBot } from "@/components/chat/ChatBot";
import { useGradStore } from "@/store/useGradStore";
import { calcGpa, getSemesters, getTotalCredits } from "@/lib/calculations";

export function ChatFAB() {
  const [chatOpen, setChatOpen] = useState(false);
  const { data } = useGradStore();
  const { profile, courses } = data;

  const totalCr = getTotalCredits(courses);
  const semCount = getSemesters(courses).length;
  const gpa = calcGpa(courses);

  const contextData = {
    totalCr,
    reqCredits: profile.reqCredits,
    semCount,
    reqSemesters: profile.reqSemesters,
    gpa,
  };

  return (
    <>
      {chatOpen && (
        <ChatBot onClose={() => setChatOpen(false)} contextData={contextData} />
      )}

      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 z-40 w-[50px] h-[50px] rounded-full bg-black text-white border-none cursor-pointer flex items-center justify-center shadow-lg"
          aria-label="채팅 열기"
        >
          <MessageCircle size={24} />
        </button>
      )}
    </>
  );
}
