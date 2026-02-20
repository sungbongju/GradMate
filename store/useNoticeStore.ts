import { create } from "zustand";
import type { Notice, NoticeAPIResponse } from "@/lib/types";

interface NoticeStore {
  notices: Notice[];
  loading: boolean;
  error: string | null;
  lastUpdated: string | null;
  fetchNotices: (dept: string, degree: string) => Promise<void>;
}

export const useNoticeStore = create<NoticeStore>((set) => ({
  notices: [],
  loading: false,
  error: null,
  lastUpdated: null,

  fetchNotices: async (dept, degree) => {
    set({ loading: true, error: null });
    try {
      const params = new URLSearchParams({ dept, degree });
      const res = await fetch(`/api/notices?${params}`);

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data: NoticeAPIResponse = await res.json();
      set({
        notices: data.notices,
        lastUpdated: data.meta.updatedAt,
        loading: false,
      });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "알 수 없는 오류",
        loading: false,
      });
    }
  },
}));
