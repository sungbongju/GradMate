# GradMate Database (데이터 모델)

> 기준 코드: index.html v12 | localStorage 기반 클라이언트 사이드

---

## 1. 저장 방식

```
키: "gradmate_data" (L95)
저장소: localStorage
포맷: JSON 단일 객체
쓰기: useEffect로 data 변경 시 자동 저장 (L316)
읽기: 앱 로드 시 loadData() → parse → fallback to defaultData (L98-109)
```

---

## 2. 현재 스키마 (코드에서 추출)

```javascript
// L99-109: defaultData
{
  version: 1,                    // 스키마 버전
  
  profile: {                     // L91: defaultProfile
    name:        "",             // string
    dept:        "AI헬스케어융합학과",  // string (7개 학과 선택지, L236)
    degree:      "석사",          // "석사" | "박사" | "석·박사통합" (L239)
    admYear:     "2025",         // string (입학연도)
    admSem:      "2",            // "1" (전기) | "2" (후기)
    reqCredits:  24,             // number (졸업 필요학점)
    reqSemesters: 4,             // number (필요학기)
    reqGpa:      3.0             // number (최소 GPA)
  },
  
  courses: [                     // L101-107: 배열, 초기 5과목 프리셋
    {
      id:    "c1",               // string (생성시 "c" + Date.now())
      sem:   "2025-2",           // string (YYYY-S 형식)
      name:  "융합연구방법론(AI)", // string (과목명)
      cr:    3,                  // number (학점, 1~12)
      cat:   "공통필수",          // "공통필수"|"전공필수"|"전공선택"|"인턴십"|"연구지도" (L197)
      grade: "A+",               // "A+"|"A0"|"B+"|"B0"|"C+"|"C0"|"D+"|"D0"|"F"|"P"|"NP"|"" (L203)
      prof:  "박대근",            // string
      day:   "목",               // ""|"월"|"화"|"수"|"목"|"금"|"토" (L209)
      time:  "09:00",            // string
      loc:   "미래관316"          // string
    }
  ],
  
  milestones: {                  // L92: defaultMilestones
    qualExam:     "none",        // "none" | "inprog" | "done"
    proposal:     "none",        // "none" | "inprog" | "done"
    defense:      "none",        // "none" | "inprog" | "done"
    presentation: "none"         // "none" | "inprog" | "done"
  }
}
```

---

## 3. 성적 매핑 테이블 (L96)

```javascript
const gradeMap = {
  'A+': 4.5, 'A0': 4.0,
  'B+': 3.5, 'B0': 3.0,
  'C+': 2.5, 'C0': 2.0,
  'D+': 1.5, 'D0': 1.0,
  'F':  0
  // P, NP → gradeMap에 없음 → GPA 계산에서 제외 (L323)
};
```

---

## 4. 계산 로직 (L322-337)

### GPA (L323-324)

```
gradedCourses = courses.filter(c => c.grade && c.grade !== 'P' && c.grade !== 'NP')
GPA = Σ(gradeMap[grade] × credit) / Σ(credit)
반올림: Math.round(... * 100) / 100
```

### 등록학기 수 (L325-326)

```
semesters = [...new Set(courses.map(c => c.sem))].sort()
semCount = semesters.length
```

### 종합 진행률 (L329)

```
overall = Math.round(
    min(totalCr / reqCredits, 1) × 25
  + min(semCount / reqSemesters, 1) × 20
  + (gpa >= reqGpa ? 15 : 0)
  + (qualExam === 'done' ? 15 : 0)     // msDone() L327
  + (defense === 'done' ? 15 : 0)
  + (presentation === 'done' ? 10 : 0)
)
```

| 요건 | 가중치 | 타입 | 비고 |
|------|--------|------|------|
| 이수학점 | 25% | 비율 (연속) | min cap at 1.0 |
| 등록학기 | 20% | 비율 (연속) | 고유 학기 수 기준 |
| GPA | 15% | 이진 | ≥ reqGpa면 15, 아니면 0 |
| 자격시험 | 15% | 이진 | done이면 15 |
| 학위논문 본심사 | 15% | 이진 | done이면 15 |
| 학술발표 | 10% | 이진 | done이면 10 |

**"진행 중" 처리** (L328): 프로그레스 바에만 50% 반영 (`msPct`), 종합 수치에는 미반영 (`msDone`).

---

## 5. 데이터 흐름

```
[앱 시작]
    │
    ▼
loadData() ──→ localStorage에 데이터 있음? ──→ parse & return
    │                                            │
    ▼ (없으면)                                    ▼
defaultData (프리셋 5과목)               [data state 초기화]
                                              │
                                              ▼
[사용자 조작] ──→ update(fn) ──→ JSON.parse(JSON.stringify(data))
                                    │ (deep clone)
                                    ▼
                              fn(clonedData)  ← 변경 적용
                                    │
                                    ▼
                              setData(newData)
                                    │
                                    ▼
                              useEffect ──→ localStorage.setItem()
```

### 백업/복원 (L339-341)

```
내보내기: JSON.stringify(data, null, 2) → Blob → download link
불러오기: FileReader → JSON.parse → version 체크 → setData
초기화:   confirm() → setData(defaultData)
```

---

## 6. 프리셋 데이터 (L101-107)

초기 설치 시 AI헬스케어융합학과 2025-2학기 5과목이 내장:

| 과목 | 학점 | 구분 | 성적 | 교수 |
|------|------|------|------|------|
| 융합연구방법론(AI) | 3 | 공통필수 | A+ | 박대근 |
| AI응용사례연구Ⅰ | 2 | 전공선택 | A0 | 정경인 |
| 펨테크디지털헬스케어 인턴십 | 1 | 인턴십 | P | 한현욱 |
| 의료인공지능 | 3 | 공통필수 | A0 | 조백환 |
| 인공지능을 활용한 시계열 예측 | 3 | 전공선택 | A+ | 박대근 |

---

## 7. P0 확장 제안

### 7-1. 마일스톤 확장 (string → object)

```javascript
// 현재: milestones.qualExam = "done"
// 제안:
milestones: {
  qualExam: {
    status: "done",          // "none" | "inprog" | "done"
    date:   "2026-01-15",   // ISO date string (nullable)
    note:   "1차 합격"       // string (nullable)
  },
  // ...
}
```

⚠️ **마이그레이션**: `version: 1 → 2` 변경 시, 앱 로드 시점에서 기존 string을 object로 변환하는 로직 필요.

```javascript
// 마이그레이션 예시
if (data.version === 1) {
  for (const key of Object.keys(data.milestones)) {
    if (typeof data.milestones[key] === 'string') {
      data.milestones[key] = { status: data.milestones[key], date: null, note: '' };
    }
  }
  data.version = 2;
}
```

### 7-2. 구분별 필요학점 (profile 확장)

```javascript
profile: {
  ...
  categorizedReqs: {    // 신규 필드
    "공통필수": 6,
    "전공필수": 3,
    "전공선택": 12,
    "인턴십": 1,
    "연구지도": 2
  }
}
```

계산: `courses.filter(c => c.cat === '공통필수').reduce((s,c) => s + c.cr, 0)` — 이미 `cat` 데이터 있으므로 즉시 가능.

### 7-3. 메타 정보 (지표 측정용)

```javascript
meta: {
  createdAt:    "2025-09-01T09:00:00Z",
  lastAccessed: "2026-02-13T14:30:00Z",
  appVersion:   "1.1.0"
}
```

---

## 8. 제약 사항

| 제약 | 현재 코드 영향 | 완화 |
|------|--------------|------|
| localStorage 5-10MB | 과목 수백 개까지 OK | 대학원은 24학점(~8과목×4학기)이므로 충분 |
| 캐시 삭제 시 유실 | 전체 데이터 손실 | JSON 백업 기능 있음 (L339) |
| 기기 간 동기화 불가 | PC↔모바일 연동 안됨 | JSON 파일 수동 이동 |
| 입력 검증 없음 | 잘못된 학점(0, 99 등) 저장 가능 | P0에서 validation 추가 |
| ID 생성 | `'c' + Date.now()` (L532) | 밀리초 충돌 가능성 낮으나 UUID 전환 고려 |

---

*index.html v12 코드 (L91-341 중심) 직접 분석 기반 작성*
