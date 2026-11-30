/** 고객 유형 — PLAN.md 1장 타깃 고객 */
export type Segment = "prime" | "construction" | "mid" | "small";

/** 특화 패키지 ID — PLAN.md 4-2 / PROPOSAL.md 4-2 */
export type PackageId = "A" | "B" | "C" | "D" | "E" | "F" | "G";

export type LawStatus = "enforced" | "upcoming" | "pending";

export interface LawItem {
  id: string;
  /** 화면 표시용 날짜 (예: 2027.1.1) */
  date: string;
  /** 정렬용 ISO 날짜. 입법 추진 과제는 비워 둔다 */
  sortKey?: string;
  title: string;
  detail: string;
  action: string;
  status: LawStatus;
  /** 비어 있으면 전 사업장 공통 */
  segments: Segment[];
  penalty?: string;
  /** 출처 간 시행일 상이 또는 미확정 */
  uncertain?: boolean;
  packages: PackageId[];
}

export interface ServicePackage {
  id: PackageId;
  name: string;
  target: string;
  segments: Segment[];
  summary: string;
  tasks: string[];
  deliverables: string[];
}

export interface DiagnosisQuestion {
  id: string;
  question: string;
  /** "예"가 위험 신호인 경우 riskIf = "yes" */
  riskIf: "yes" | "no";
  weight: 1 | 2 | 3;
  segments: Segment[];
  packages: PackageId[];
  why: string;
}
