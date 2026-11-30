import type { DiagnosisQuestion } from "./types";

/** PROPOSAL.md 3장 리스크 진단 체크리스트 — segments 가 비면 공통 문항 */
export const QUESTIONS: DiagnosisQuestion[] = [
  // 공통
  { id: "q-minwage", question: "2027년 최저임금(10,700원)을 반영하면 미달되는 직군이 있습니까? (수습·단시간·고정OT 포함 임금 기준)", riskIf: "yes", weight: 3, segments: [], packages: ["B", "F"], why: "최저임금 미달은 형사처벌 대상입니다." },
  { id: "q-inclusive", question: "포괄임금(고정OT) 계약을 쓰고 있습니까?", riskIf: "yes", weight: 2, segments: [], packages: ["C"], why: "포괄임금 금지 입법이 추진 중이고, 노동부 오남용 방지 지침으로 이미 감독 중입니다." },
  { id: "q-hours", question: "근로자별 실근로시간을 기록·보관하고 있습니까?", riskIf: "no", weight: 2, segments: [], packages: ["C", "B"], why: "초과근로수당 분쟁 시 입증 책임이 사업주에게 돌아옵니다." },
  { id: "q-rules-2026", question: "취업규칙에 2026년 모성보호·육아 개정 사항(단기 육아휴직, 배우자 유산·사산휴가 등)을 반영했습니까?", riskIf: "no", weight: 2, segments: [], packages: ["B"], why: "개정 사항은 취업규칙 반영 여부와 무관하게 시행일부터 적용됩니다." },
  { id: "q-leave-system", question: "연차 반일·시간 단위 사용을 처리할 근태 시스템이 준비되어 있습니까? (2027.6.10 시행)", riskIf: "no", weight: 2, segments: [], packages: ["B"], why: "연차 사용을 이유로 한 불리한 처우는 500만 원 이하 벌금입니다." },
  { id: "q-arrears", question: "최근 1년간 임금·퇴직금 지급 지연 사례가 있었습니까?", riskIf: "yes", weight: 3, segments: [], packages: ["F"], why: "체불 처벌이 5년 이하 징역·5천만 원 이하 벌금으로 상향되었습니다." },
  { id: "q-freelancer", question: "프리랜서·3.3% 계약자 중 출퇴근·업무지시를 받는 인력이 있습니까?", riskIf: "yes", weight: 2, segments: [], packages: ["E", "B"], why: "근로자 추정제가 도입되면 반증 책임이 사업주에게 있습니다." },
  { id: "q-harassment", question: "직장 내 괴롭힘 신고·조사 절차가 문서화되어 있습니까?", riskIf: "no", weight: 1, segments: [], packages: ["E", "B"], why: "5인 미만 사업장까지 적용 확대가 우선 추진되는 항목입니다." },
  // 원청
  { id: "q-prime-control", question: "하청 근로자에게 직접 업무 지시·평가를 하거나 단가를 임금과 연동한 적이 있습니까?", riskIf: "yes", weight: 3, segments: ["prime"], packages: ["A"], why: "노동위원회가 원청의 '실질적 지배력'을 판단하는 핵심 근거입니다." },
  { id: "q-prime-manual", question: "하청 노조 교섭 요구에 대응할 내부 매뉴얼이 있습니까?", riskIf: "no", weight: 3, segments: ["prime"], packages: ["A"], why: "7월 기준 원청 441곳이 교섭 요구를 받았습니다." },
  { id: "q-prime-stop", question: "하청 근로자의 작업중지 요구를 접수·처리할 절차가 있습니까? (2027.4.28 예정)", riskIf: "no", weight: 2, segments: ["prime"], packages: ["A", "D"], why: "개정 산안법에 따라 하청 근로자의 원청 대상 작업중지 요구가 허용될 예정입니다." },
  // 건설·조선·제조
  { id: "q-con-wage", question: "도급계약서에 임금 상당액 구분지급 조항을 반영했습니까? (2027.1.1)", riskIf: "no", weight: 3, segments: ["construction"], packages: ["B", "D"], why: "원청은 임금 상당액 별도 지급과 지급 확인 의무를 집니다." },
  { id: "q-con-risk", question: "위험성평가 이행 증빙(회의록·개선 조치 기록)을 보관하고 있습니까?", riskIf: "no", weight: 3, segments: ["construction"], packages: ["D"], why: "2027.1.1부터 50인 이상 사업장은 미실시 시 과태료가 부과됩니다." },
  // 중소·중견
  { id: "q-mid-pay", question: "정년연장(2037년 65세 안)에 대비한 임금체계 검토를 시작했습니까?", riskIf: "no", weight: 2, segments: ["mid"], packages: ["C"], why: "연공급 구조에서는 정년연장 시 인건비 부담이 크게 늘어납니다." },
  { id: "q-mid-council", question: "노사협의회를 법정 주기(분기 1회)에 맞춰 운영하고 있습니까?", riskIf: "no", weight: 1, segments: ["mid"], packages: ["B"], why: "30인 이상 사업장은 노사협의회 설치·운영 의무가 있습니다." },
  // 소규모
  { id: "q-small-contract", question: "모든 근로자와 서면 근로계약서를 작성·교부했습니까?", riskIf: "no", weight: 3, segments: ["small"], packages: ["E"], why: "규모와 무관하게 미작성·미교부 시 벌금 대상입니다." },
  { id: "q-small-payslip", question: "임금명세서에 항목별 계산 방법을 기재해 교부하고 있습니까?", riskIf: "no", weight: 2, segments: ["small"], packages: ["E", "F"], why: "임금명세서 미교부·부실기재는 과태료 대상입니다." },
];

export function riskLevel(ratio: number) {
  if (ratio >= 0.5) return { label: "높음", tone: "high" as const, message: "시행일 전에 즉시 정비가 필요한 항목이 많습니다." };
  if (ratio >= 0.25) return { label: "주의", tone: "mid" as const, message: "일부 항목은 2027년 시행 전에 보완이 필요합니다." };
  return { label: "양호", tone: "low" as const, message: "기본 체계는 갖춰져 있습니다. 입법 추진 과제를 모니터링하세요." };
}
