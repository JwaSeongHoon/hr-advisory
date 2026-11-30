import type { PackageId, ServicePackage } from "./types";

/** PLAN.md 4-1 / PROPOSAL.md 4-1 */
export const RETAINER_SCOPE = [
  { title: "상담", desc: "인사노무 전반 전화·메일·메신저 상담(횟수 무제한), 정기 방문 상담" },
  { title: "문서 검토", desc: "근로계약서, 취업규칙, 사규, 징계·해고 절차 검토 및 의견서" },
  { title: "법령 브리핑", desc: "분기 1회 정기 브리핑 + 시행 30일 전 사전 알림 (시행일 캘린더 관리)" },
  { title: "행정 대응", desc: "근로감독·진정·출석요구 대응 자문" },
  { title: "지원금", desc: "고용·육아·근로시간 단축 관련 정부 지원금 안내" },
];

/** PLAN.md 4-2 / PROPOSAL.md 4-2 */
export const PACKAGES: ServicePackage[] = [
  {
    id: "A",
    name: "원청 교섭 대응",
    target: "원청·대기업",
    segments: ["prime"],
    summary: "개정 노조법에 따른 하청 노조 교섭 요구를 단계별로 대응합니다.",
    tasks: ["사용자성 리스크 진단", "교섭 대응 가이드라인", "교섭 의제 관리", "노동위원회 시정신청·재심 대응", "행정소송·집행정지 판단 지원"],
    deliverables: ["리스크 진단서", "대응 매뉴얼"],
  },
  {
    id: "B",
    name: "2027 법 개정 일괄 대응",
    target: "전 사업장",
    segments: ["prime", "construction", "mid", "small"],
    summary: "2026~2027 개정 사항을 규정·계약서에 한 번에 반영합니다.",
    tasks: ["최저임금 10,700원 반영 점검", "연차 분할 사용 규정화", "도급 임금 구분지급 반영", "모성보호 개정 반영"],
    deliverables: ["취업규칙 개정안", "근로계약서 양식"],
  },
  {
    id: "C",
    name: "임금체계 개편",
    target: "50인 이상",
    segments: ["mid", "prime"],
    summary: "정년연장·포괄임금 금지에 대비해 임금 구조를 재설계합니다.",
    tasks: ["포괄임금 해소", "임금피크제·직무급 설계", "인건비 시뮬레이션"],
    deliverables: ["임금체계 개편안", "노사 설명자료"],
  },
  {
    id: "D",
    name: "산업안전 컴플라이언스",
    target: "50인 이상·건설업",
    segments: ["construction", "mid"],
    summary: "위험성평가 과태료·개정 산안법 시행에 맞춰 안전 체계를 점검합니다.",
    tasks: ["위험성평가 이행 점검", "도급·안전 계약 조항 정비", "작업중지 요구 대응 절차"],
    deliverables: ["점검 보고서", "절차서"],
  },
  {
    id: "E",
    name: "소규모 사업장 정비",
    target: "5인 미만~30인",
    segments: ["small"],
    summary: "근로기준법 확대 적용에 대비한 노무관리 기본 세트를 갖춥니다.",
    tasks: ["근로계약서·임금명세서 정비", "기본 취업규칙 구축", "괴롭힘·모성보호 절차"],
    deliverables: ["기본 규정 세트"],
  },
  {
    id: "F",
    name: "급여·4대보험 아웃소싱",
    target: "중소기업",
    segments: ["small", "mid"],
    summary: "체불 처벌 강화에 맞춰 급여 계산과 신고를 정확하게 대행합니다.",
    tasks: ["월 급여 계산", "4대보험 취득·상실·정산 신고"],
    deliverables: ["월 급여대장"],
  },
  {
    id: "G",
    name: "주 4.5일제 도입 컨설팅",
    target: "도입 검토 기업",
    segments: ["mid", "small"],
    summary: "근무제도 설계와 정부 지원사업 신청을 함께 지원합니다.",
    tasks: ["근무제도 설계", "노사 합의 지원", "정부 지원사업 신청"],
    deliverables: ["제도 설계안", "신청서류"],
  },
];

export const PACKAGE_MAP = Object.fromEntries(PACKAGES.map((p) => [p.id, p])) as Record<PackageId, ServicePackage>;

/** PROPOSAL.md 4-3 */
export const SEPARATE_SERVICES = [
  "부당해고·부당노동행위 구제신청 대리 (지노위·중노위)",
  "단체교섭·쟁의조정 대리",
  "직장 내 괴롭힘·성희롱 외부 조사",
  "인수합병 노무 실사 (Due Diligence)",
];
