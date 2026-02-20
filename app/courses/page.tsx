"use client";

import { useState } from "react";
import { useGradStore } from "@/store/useGradStore";
import { getSemesters } from "@/lib/calculations";
import type { Course } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { Btn } from "@/components/ui/Btn";
import { Modal } from "@/components/ui/Modal";
import { Plus, Clock, ClipboardList } from "lucide-react";
import { SemesterGroup } from "@/components/courses/SemesterGroup";
import { CourseFormModal } from "@/components/courses/CourseFormModal";
import { TranscriptModal } from "@/components/courses/TranscriptModal";
import { TimetableView } from "@/components/courses/TimetableView";

type ModalType = "courseForm" | "transcript" | "timetable" | null;

export default function CoursesPage() {
  const { data, addCourse, updateCourse, deleteCourse, importCourses } = useGradStore();
  const courses = data.courses;
  const semesters = getSemesters(courses);

  const [modal, setModal] = useState<ModalType>(null);
  const [editCourse, setEditCourse] = useState<Course | null>(null);

  /* Handlers */
  const handleEdit = (course: Course) => {
    setEditCourse(course);
    setModal("courseForm");
  };

  const handleDelete = (id: string) => {
    deleteCourse(id);
  };

  const handleCourseSave = (formData: Omit<Course, "id"> & { id?: string }) => {
    if (editCourse) {
      // Edit: preserve existing id
      updateCourse(editCourse.id, formData);
    } else {
      // Add: generate new id
      const newCourse: Course = {
        ...formData,
        id: "c" + Date.now() + Math.random().toString(36).slice(2, 6),
      };
      addCourse(newCourse);
    }
    setModal(null);
    setEditCourse(null);
  };

  const handleTranscriptImport = (newCourses: Course[]) => {
    importCourses(newCourses);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {/* Header */}
      <div
        className="fu fu1"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <p style={{ fontSize: 15, fontWeight: 600 }}>이수현황</p>
        <div style={{ display: "flex", gap: 6 }}>
          <Btn onClick={() => setModal("timetable")}>
            <Clock size={14} />
            <span style={{ fontSize: 12 }}>시간표</span>
          </Btn>
          <Btn onClick={() => setModal("transcript")}>
            <ClipboardList size={14} />
            <span style={{ fontSize: 12 }}>성적표 가져오기</span>
          </Btn>
          <Btn
            variant="accent"
            onClick={() => {
              setEditCourse(null);
              setModal("courseForm");
            }}
          >
            <Plus size={14} />
            <span style={{ fontSize: 12 }}>과목 추가</span>
          </Btn>
        </div>
      </div>

      {/* Semester groups */}
      {semesters.map((sem) => {
        const semCourses = courses.filter((c) => c.sem === sem);
        return (
          <SemesterGroup
            key={sem}
            semester={sem}
            courses={semCourses}
            onEdit={handleEdit}
            onDelete={handleDelete}
            className="fu fu2"
          />
        );
      })}

      {/* Empty state */}
      {courses.length === 0 && (
        <Card style={{ padding: "40px 20px", textAlign: "center" }}>
          <p style={{ color: "var(--tt)", fontSize: 13 }}>
            아직 등록된 과목이 없습니다.
          </p>
          <Btn
            variant="accent"
            onClick={() => {
              setEditCourse(null);
              setModal("courseForm");
            }}
            style={{ marginTop: 12 }}
          >
            <Plus size={14} /> 과목 추가
          </Btn>
        </Card>
      )}

      {/* Course Form Modal */}
      <CourseFormModal
        open={modal === "courseForm"}
        onClose={() => {
          setModal(null);
          setEditCourse(null);
        }}
        onSave={handleCourseSave}
        initial={editCourse}
        title={editCourse ? "과목 수정" : "과목 추가"}
      />

      {/* Transcript Import Modal */}
      <TranscriptModal
        open={modal === "transcript"}
        onClose={() => setModal(null)}
        onImport={handleTranscriptImport}
      />

      {/* Timetable Modal */}
      <Modal
        open={modal === "timetable"}
        onClose={() => setModal(null)}
        title="시간표"
      >
        <TimetableView courses={courses} semesters={semesters} />
      </Modal>
    </div>
  );
}
