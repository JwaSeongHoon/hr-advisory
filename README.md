# 인사노무 상시자문 솔루션 (Next.js)

`../PLAN.md` 기획안과 `../PROPOSAL.md` 제안서를 웹 솔루션으로 구현한 프로젝트입니다.
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4

## 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## 페이지 구성 (PLAN.md 목차 대응)

| 경로 | PLAN.md | 기능 |
|---|---|---|
| `/` | 1. 기획 방향 | 핵심 메시지, 노조법 현황 수치, 2027 시행 사항, 처벌 강화, 도구 진입 |
| `/laws` | 3-1, 3-3, 3-4 | 2027 월별 시행 캘린더 + 상태·유형·키워드 필터 법령 목록 |
| `/labor-union` | 3-2 | 개정 노조법 현황, 판정 사례, 분쟁 4단계, 원청 교섭 대응 패키지 |
| `/diagnosis` | 목차 3 | 유형별 리스크 자가진단 → 리스크 수준·추천 패키지 |
| `/services` | 4 | 상시자문, 특화 패키지 A~G, 별도 업무 |
| `/pricing` | 5 | 인원 구간·패키지·12개월 할인 반영 견적 계산기 |
| `/process` | 6 | 4단계 방법론, 2027 상반기 실행 일정, 수행 조직·실적 |
| `/proposal` | 목차 전체 | 진단·견적이 반영된 **맞춤 제안서 생성 → PDF 저장(인쇄)** |
| `/contact` | — | 상담 신청 폼 → `POST /api/contact` |
| `/sources` | 8 | 근거 자료 |

진단 → 견적 → 제안서 → 상담 신청은 하나의 고객 프로필(`src/lib/profile.ts`)을 공유합니다.
프로필은 브라우저 localStorage에만 저장됩니다.

## 수정 위치

모든 콘텐츠는 `src/data/` 에 있습니다. 법령이 바뀌면 이 폴더만 고치면 됩니다.

| 파일 | 내용 | 해야 할 일 |
|---|---|---|
| `site.ts` | 노무법인명·연락처·수행 조직·실적 | **`[ ]` 자리표시자를 실제 값으로 교체** |
| `pricing.ts` | 월 자문료·패키지 착수가·할인율 | **예시 금액 → 자사 기준 금액** |
| `laws.ts` | 법령 시행일·내용 (`uncertain: true` = 시행일 확인 필요) | 시행령 확정 시 갱신 |
| `laborUnion.ts` | 노조법 통계·판정 사례 | 신규 판정 추가 |
| `diagnosis.ts` | 자가진단 문항·가중치·연결 패키지 | |
| `services.ts`, `process.ts`, `sources.ts` | 서비스·일정·출처 | |

## 상담 신청 저장

데모 구현으로 `.data/inquiries.jsonl` 에 한 줄씩 저장합니다(git 제외).
Vercel 등 서버리스 환경은 파일을 쓸 수 없으므로 접수 내용을 서버 로그(Vercel 대시보드 → Logs, `[inquiry]`)에 남깁니다.
로그는 보관 기간이 짧으니, 실제 운영 전 `src/app/api/contact/route.ts` 를 DB·CRM·메일 발송으로 교체하세요.
