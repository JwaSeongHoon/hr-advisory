import type { PackageId } from "./types";

/**
 * 자문료 설정 — PLAN.md 5장 / PROPOSAL.md 7장
 * ⚠ 금액은 시장 공개 사례를 참고한 "예시"입니다. 자사 기준으로 수정하세요.
 * 단위: 원, 부가세 별도
 */
export interface Tier {
  id: string;
  label: string;
  min: number;
  /** 포함하지 않는 상한. null 이면 상한 없음 */
  max: number | null;
  monthly: number | null; // null = 별도 협의
  visits: string;
}

export const TIERS: Tier[] = [
  { id: "t1", label: "5인 미만", min: 1, max: 5, monthly: 150_000, visits: "연 2회" },
  { id: "t2", label: "5~29인", min: 5, max: 30, monthly: 300_000, visits: "분기 1회" },
  { id: "t3", label: "30~99인", min: 30, max: 100, monthly: 500_000, visits: "격월 1회" },
  { id: "t4", label: "100~299인", min: 100, max: 300, monthly: 950_000, visits: "월 1회" },
  { id: "t5", label: "300인 이상", min: 300, max: null, monthly: null, visits: "별도 협의" },
];

/** 특화 패키지 예시 착수가(프로젝트 1회). null = 견적 */
export const PACKAGE_PRICE: Record<PackageId, { from: number | null; unit: string }> = {
  A: { from: 5_000_000, unit: "프로젝트" },
  B: { from: 1_500_000, unit: "프로젝트" },
  C: { from: 8_000_000, unit: "프로젝트" },
  D: { from: 3_000_000, unit: "프로젝트" },
  E: { from: 700_000, unit: "프로젝트" },
  F: { from: 10_000, unit: "인/월" },
  G: { from: 2_000_000, unit: "프로젝트" },
};

export const CONTRACT = {
  months: 12,
  /** 12개월 계약 시 특화 패키지 할인율 */
  packageDiscount: 0.1,
  /** 12개월 계약 시 착수 진단 무상 */
  freeAuditValue: 1_000_000,
  vat: 0.1,
};

export const MARKET_REFERENCE = [
  "노무 법률자문 단독: 소규모 기준 월 15만~40만 원",
  "자문 + 급여정산 + 4대보험 신고: 5~9인 기준 월 25만~50만 원",
  "시장 일반 방식: 사업장 인원 구간별 월정액 + 업무 범위 견적",
];
