/** PLAN.md 3-2 / PROPOSAL.md 2장 — 개정 노조법 시행 이후 동향 */

export const UNION_STATS = [
  { label: "시행 첫 주 교섭 요구 하청 노조", value: "683곳", sub: "원청 287곳 대상 (3.10~3.18)" },
  { label: "누적 교섭 요구 하청 노조", value: "1,168곳", sub: "원청 441곳 대상 (7.3. 기준)" },
  { label: "시정신청 원청 사용자성 인정률", value: "87%+", sub: "노동위원회 판정 기준" },
  { label: "교섭단위 분리 신청 인정률", value: "약 40%", sub: "60% 기각" },
];

export const UNION_CASES = [
  { body: "충남지노위 (2026.4.2)", case: "한국자산관리공사 등 공공기관 4곳", result: "시정신청 전부 인용 — 공공부문 첫 인정", tone: "recognized" },
  { body: "서울지노위", case: "인덕대·성공회대·한국공항공사", result: "원청 사용자성 인정", tone: "recognized" },
  { body: "울산지노위 (2026.6)", case: "현대차 하청노조 10곳", result: "사용자성 인정", tone: "recognized" },
  { body: "중앙노동위원회 재심", case: "중흥건설·중흥토건", result: "초심 기각 뒤집고 사용자성 인정 — 첫 재심 판정", tone: "recognized" },
  { body: "중앙노동위원회", case: "현대차 대리점 영업사원", result: "교섭 의무 없음", tone: "denied" },
  { body: "서울행정법원 (2026.9)", case: "동희오토·포스코", result: "시정명령 집행정지 신청 인용", tone: "denied" },
] as const;

export const DISPUTE_STAGES = [
  { step: 1, title: "교섭 요구 접수", desc: "하청 노조의 단체교섭 요구서 도달, 사용자성 여부 1차 판단" },
  { step: 2, title: "교섭요구 사실공고 · 교섭단위 분리", desc: "공고 여부 결정, 시정신청·분리신청 대응" },
  { step: 3, title: "부당노동행위 분쟁", desc: "교섭 거부·해태를 둘러싼 구제신청" },
  { step: 4, title: "쟁의조정 · 쟁의행위", desc: "조정 신청, 쟁의행위 대응 및 손해 관리" },
];

export const UNION_PREP = [
  "교섭 요구가 오기 전 내부 대응 가이드라인 마련",
  "하청 근로조건 관여 흔적(지시·평가·단가 연동) 사전 점검",
  "교섭 의제가 인사·노무 관리로 확대되지 않도록 관리 — 불법파견 증거화 위험",
  "노동위원회 결정 후 수용·재심·행정소송·집행정지 여부를 법리·업계 동향과 함께 판단",
];
