"use client";

import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { ExternalLink } from "lucide-react";
import type { Notice } from "@/lib/types";

const categoryColor: Record<
  string,
  "accent" | "success" | "warning" | "danger" | "default"
> = {
  수강신청: "accent",
  "등록/장학": "warning",
  "졸업/학위": "success",
  학사행정: "default",
  "연구/학술": "accent",
  "채용/인턴": "warning",
  일반: "default",
};

export function NoticeCard({ notice }: { notice: Notice }) {
  return (
    <Card className="fu" style={{ animationDelay: "0.03s" }}>
      <a
        href={notice.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block p-4 transition-colors hover:bg-surface-hover"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-1.5 flex-wrap">
              {notice.isPinned && (
                <span className="text-[12px] font-semibold text-accent">
                  📌
                </span>
              )}
              <Tag color={categoryColor[notice.category] || "default"}>
                {notice.category}
              </Tag>
              {notice.isNew && (
                <span className="text-[11px] font-semibold text-danger px-1.5 py-0.5 bg-dl rounded">
                  NEW
                </span>
              )}
            </div>
            <p className="text-[15px] font-medium leading-snug line-clamp-2">
              {notice.title}
            </p>
            <p className="text-[13px] text-tt mt-1.5">
              {notice.source} · {notice.date}
            </p>
            {notice.isRelevant && notice.relevanceReason && (
              <p className="text-[13px] text-accent mt-1">
                💡 {notice.relevanceReason}
              </p>
            )}
          </div>
          <ExternalLink size={14} className="text-tt shrink-0 mt-1" />
        </div>
      </a>
    </Card>
  );
}
