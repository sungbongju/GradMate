# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**GradMate** — 차의과학대학교 대학원생 졸업요건 추적 모바일 웹 앱. Next.js 14 App Router 기반, Vercel 배포 대상. 데이터는 클라이언트 localStorage에 저장 (서버 DB 없음).

## Commands

```bash
npm run dev          # 개발 서버 (localhost:3000)
npm run build        # 프로덕션 빌드
npm run lint         # ESLint
npm test             # vitest run (전체 테스트)
npm run test:watch   # vitest watch 모드
npx vitest run __tests__/lib   # 특정 디렉토리만 테스트
```

## Tech Stack

- **Framework**: Next.js 14+ (App Router, TypeScript)
- **Styling**: Tailwind CSS v4 (CSS 변수 연동, `@theme inline` 방식)
- **State**: Zustand + persist middleware (localStorage 키: `gradmate_data`)
- **Icons**: lucide-react
- **Excel**: xlsx (SheetJS)
- **Crawling**: cheerio (서버사이드, API Route)
- **Testing**: Vitest + @testing-library/react + jsdom

## Architecture

### Directory Structure
```
app/                  # Next.js App Router 페이지
  page.tsx            # 개요(Overview) — "/"
  courses/page.tsx    # 이수현황 — "/courses"
  notices/page.tsx    # 공지사항 — "/notices"
  settings/page.tsx   # 설정 — "/settings"
  api/notices/route.ts # 공지 크롤링 API
components/
  ui/                 # 공유 UI (Tag, Bar, Card, Btn, Input, Select, Modal, Div)
  layout/             # Header, BottomNav
  overview/           # ProgressCard, StatsGrid, RequirementsList, ProcedureFlow
  courses/            # SemesterGroup, CourseItem, CourseFormModal, TranscriptModal, TimetableView
  notices/            # NoticeCard
  settings/           # ProfileFormModal, MilestoneModal
  chat/               # ChatBot
store/
  useGradStore.ts     # 메인 데이터 스토어 (Zustand persist)
  useNoticeStore.ts   # 공지사항 스토어
lib/
  types.ts            # TypeScript 인터페이스
  constants.ts        # gradeMap, defaultProfile, defaultData 등
  calculations.ts     # GPA, 진행률, 졸업요건 계산
  parseTranscript.ts  # 텍스트 성적표 파싱
  parseExcel.ts       # 엑셀 성적표 파싱
  scraper.ts          # cheerio 크롤러
  noticeFilter.ts     # 공지 카테고리 분류 + 개인화 필터
__tests__/            # Vitest 테스트
docs/                 # 설계 문서 (PRD, benchmark, database, design-reference)
legacy/               # 기존 단일 HTML 버전 (index.html)
```

### Data Model
- localStorage 키: `gradmate_data` (기존 HTML 버전과 호환)
- 스키마: `{ version, profile, courses[], milestones }`
- GPA 계산: `Σ(gradePoints × credits) / Σ(credits)` (P/NP 제외)
- 종합 진행률 가중합: 이수학점(25%) + 등록학기(20%) + GPA(15%) + 자격시험(15%) + 본심사(15%) + 학술발표(10%)

### Key Patterns
- `"use client"` — localStorage/useState 사용하는 모든 컴포넌트에 필수
- Tailwind v4 — `@theme inline`으로 CSS 변수를 테마 색상으로 연동
- Korean IME — 챗봇 입력에서 `keyCode !== 229` 체크 필요
- 공지 크롤링 — grad.cha.ac.kr (WordPress SSR), 메모리 캐시 5분 TTL

## Development Rules
- TDD: 테스트를 먼저 작성하고 구현한다
- 모든 UI 텍스트는 한국어
- 디자인: `docs/design-reference.md`의 CSS 변수, 컬러 매핑, 타이포그래피를 정확히 따른다
- 모바일 퍼스트 레이아웃 (max-width: 480px)
