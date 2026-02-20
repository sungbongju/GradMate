"use client";

import { useEffect, useState } from "react";
import { useGradStore } from "@/store/useGradStore";
import { useNoticeStore } from "@/store/useNoticeStore";
import { NoticeCard } from "@/components/notices/NoticeCard";
import { Card } from "@/components/ui/Card";
import { RefreshCw } from "lucide-react";

const CATEGORIES = [
  "전체",
  "수강신청",
  "등록/장학",
  "졸업/학위",
  "학사행정",
  "연구/학술",
  "일반",
];

function formatRelativeTime(isoString: string): string {
  const diff = Date.now() - new Date(isoString).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "방금 전";
  if (mins < 60) return `${mins}분 전`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}시간 전`;
  return `${Math.floor(hours / 24)}일 전`;
}

export default function NoticesPage() {
  const { data } = useGradStore();
  const { notices, loading, error, lastUpdated, fetchNotices } =
    useNoticeStore();
  const [filter, setFilter] = useState("전체");
  const [onlyRelevant, setOnlyRelevant] = useState(false);

  useEffect(() => {
    fetchNotices(data.profile.dept, data.profile.degree);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = notices
    .filter((n) => filter === "전체" || n.category === filter)
    .filter((n) => !onlyRelevant || n.isRelevant);

  const categoryCounts = CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat] =
        cat === "전체"
          ? notices.length
          : notices.filter((n) => n.category === cat).length;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="flex flex-col gap-5">
      {/* Toolbar */}
      <div className="flex items-center justify-between fu fu1">
        <div className="flex items-center gap-3">
          {lastUpdated && (
            <span className="text-[13px] text-tt">
              업데이트: {formatRelativeTime(lastUpdated)}
            </span>
          )}
        </div>
        <button
          onClick={() =>
            fetchNotices(data.profile.dept, data.profile.degree)
          }
          className="flex items-center gap-1.5 text-[13px] text-ts px-3.5 py-2 rounded-[var(--rs)] border border-border bg-surface cursor-pointer hover:bg-surface-hover transition-colors"
          disabled={loading}
        >
          <RefreshCw
            size={13}
            className={loading ? "animate-spin" : ""}
          />
          새로고침
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-1 fu fu2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`whitespace-nowrap text-[13px] px-3.5 py-2 rounded-[var(--rs)] border transition-colors cursor-pointer ${
              filter === cat
                ? "bg-al text-accent border-accent/20 font-semibold"
                : "bg-surface text-ts border-border hover:bg-surface-hover"
            }`}
          >
            {cat}
            {categoryCounts[cat] > 0 && (
              <span className="ml-1.5 text-[12px] opacity-60">
                {categoryCounts[cat]}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Relevance Toggle */}
      <label className="flex items-center gap-2.5 text-[14px] text-ts cursor-pointer fu fu3">
        <input
          type="checkbox"
          checked={onlyRelevant}
          onChange={(e) => setOnlyRelevant(e.target.checked)}
          className="w-4 h-4 rounded accent-accent"
        />
        나와 관련된 공지만 보기
      </label>

      {/* Notice List */}
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="p-5">
              <div className="animate-pulse flex flex-col gap-3">
                <div className="h-3 bg-[#e8e8e8] rounded w-20" />
                <div className="h-4 bg-[#e8e8e8] rounded w-3/4" />
                <div className="h-3 bg-[#e8e8e8] rounded w-1/3" />
              </div>
            </Card>
          ))}
        </div>
      ) : error ? (
        <Card className="py-12 text-center">
          <p className="text-[15px] font-medium mb-2">
            공지사항을 불러올 수 없습니다
          </p>
          <p className="text-[13px] text-tt mb-4">
            아래 링크에서 직접 확인하세요
          </p>
          <a
            href="https://grad.cha.ac.kr/%ec%bb%a4%eb%ae%a4%eb%8b%88%ed%8b%b0/%ea%b3%b5%ec%a7%80%ec%82%ac%ed%95%ad/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] text-accent hover:underline"
          >
            대학원 공지사항 바로가기 →
          </a>
        </Card>
      ) : filtered.length === 0 ? (
        <Card className="py-12 text-center">
          <p className="text-[14px] text-tt">
            {notices.length === 0
              ? "공지사항을 불러오는 중이거나 등록된 공지가 없습니다."
              : "필터 조건에 맞는 공지가 없습니다."}
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((notice) => (
            <NoticeCard key={notice.id} notice={notice} />
          ))}
        </div>
      )}
    </div>
  );
}
