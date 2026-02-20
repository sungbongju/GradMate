import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { GradMateData, Course, Profile, Milestones, MilestoneStatus } from "@/lib/types";
import { defaultData, STORAGE_KEY } from "@/lib/constants";

interface GradStore {
  data: GradMateData;
  updateProfile: (profile: Partial<Profile>) => void;
  addCourse: (course: Course) => void;
  updateCourse: (id: string, updates: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
  importCourses: (courses: Course[]) => void;
  updateMilestone: (key: keyof Milestones, value: MilestoneStatus) => void;
  exportJSON: () => string;
  importJSON: (json: string) => boolean;
  resetData: () => void;
}

export const useGradStore = create<GradStore>()(
  persist(
    (set, get) => ({
      data: defaultData,

      updateProfile: (profile) =>
        set((s) => ({
          data: { ...s.data, profile: { ...s.data.profile, ...profile } },
        })),

      addCourse: (course) =>
        set((s) => ({
          data: { ...s.data, courses: [...s.data.courses, course] },
        })),

      updateCourse: (id, updates) =>
        set((s) => ({
          data: {
            ...s.data,
            courses: s.data.courses.map((c) =>
              c.id === id ? { ...c, ...updates } : c
            ),
          },
        })),

      deleteCourse: (id) =>
        set((s) => ({
          data: {
            ...s.data,
            courses: s.data.courses.filter((c) => c.id !== id),
          },
        })),

      importCourses: (newCourses) =>
        set((s) => {
          const existing = new Set(
            s.data.courses.map((c) => `${c.sem}|${c.name}`)
          );
          const unique = newCourses.filter(
            (c) => !existing.has(`${c.sem}|${c.name}`)
          );
          return {
            data: {
              ...s.data,
              courses: [...s.data.courses, ...unique],
            },
          };
        }),

      updateMilestone: (key, value) =>
        set((s) => ({
          data: {
            ...s.data,
            milestones: { ...s.data.milestones, [key]: value },
          },
        })),

      exportJSON: () => JSON.stringify(get().data, null, 2),

      importJSON: (json) => {
        try {
          const d = JSON.parse(json);
          if (d.version) {
            set({ data: d });
            return true;
          }
        } catch {
          // invalid JSON
        }
        return false;
      },

      resetData: () => set({ data: JSON.parse(JSON.stringify(defaultData)) }),
    }),
    {
      name: STORAGE_KEY,
    }
  )
);
