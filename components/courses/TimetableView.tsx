"use client";

import { useState } from "react";
import type { Course } from "@/lib/types";

interface TimetableViewProps {
  courses: Course[];
  semesters: string[];
}

const DAY_LABELS = ["월", "화", "수", "목", "금"];
const HOURS = Array.from({ length: 10 }, (_, i) => i + 9); // 09:00 - 18:00

export function TimetableView({ courses, semesters }: TimetableViewProps) {
  const [sel, setSel] = useState(
    semesters.length ? semesters[semesters.length - 1] : ""
  );

  const semCourses = courses.filter((c) => c.sem === sel && c.day && c.time);

  const getCourse = (day: string, hour: number) =>
    semCourses.find((c) => c.day === day && parseInt(c.time) === hour);

  return (
    <div>
      {/* Semester selector */}
      <div style={{ display: "flex", gap: 6, marginBottom: 14, overflowX: "auto" }}>
        {semesters.map((s) => (
          <button
            key={s}
            onClick={() => setSel(s)}
            style={{
              padding: "5px 12px",
              fontSize: 12,
              fontWeight: sel === s ? 600 : 400,
              background: sel === s ? "var(--al)" : "#f3f3f3",
              color: sel === s ? "var(--accent)" : "var(--ts)",
              border: "none",
              borderRadius: 5,
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Timetable grid */}
      <div style={{ overflowX: "auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "40px repeat(5, 1fr)",
            fontSize: 11,
            minWidth: 360,
          }}
        >
          {/* Header row */}
          <div />
          {DAY_LABELS.map((d) => (
            <div
              key={d}
              style={{
                textAlign: "center",
                fontWeight: 600,
                padding: "6px 0",
                color: "var(--ts)",
              }}
            >
              {d}
            </div>
          ))}

          {/* Time rows */}
          {HOURS.map((h) => (
            <div key={h} style={{ display: "contents" }}>
              <div
                style={{
                  textAlign: "right",
                  paddingRight: 8,
                  paddingTop: 4,
                  color: "var(--tt)",
                  fontSize: 10,
                }}
              >
                {h}:00
              </div>
              {DAY_LABELS.map((d) => {
                const c = getCourse(d, h);
                return (
                  <div
                    key={d + h}
                    style={{
                      minHeight: 36,
                      borderTop: "1px solid #f0f0f0",
                      padding: 2,
                    }}
                  >
                    {c && (
                      <div
                        style={{
                          background: "var(--al)",
                          color: "var(--accent)",
                          borderRadius: 4,
                          padding: "3px 5px",
                          fontSize: 10,
                          fontWeight: 500,
                          lineHeight: 1.3,
                        }}
                      >
                        {c.name.length > 10 ? c.name.slice(0, 10) + "..." : c.name}
                        {c.loc && (
                          <div
                            style={{
                              color: "var(--ts)",
                              fontWeight: 400,
                              marginTop: 1,
                            }}
                          >
                            {c.loc}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
