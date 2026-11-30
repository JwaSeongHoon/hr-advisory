import type { Segment } from "./types";

/** 자사 정보 — 실제 값으로 교체하세요 (PLAN.md To-Do: 자사 수행 실적·담당 노무사 프로필) */
export const SITE = {
  firmName: "[노무법인명]",
  tagline: "2027 노동법 대전환, 선제 대응으로 리스크를 경쟁력으로",
  keyMessage: "매달 바뀌는 노동법, 시행일을 놓치면 과태료·형사처벌",
  baseDate: "2026-11-30",
  phone: "02-000-0000",
  email: "contact@example.com",
  responseSla: "24시간",
};

export const SEGMENTS: Record<Segment, { label: string; desc: string }> = {
  prime: { label: "원청 기업", desc: "하청·협력사를 둔 기업 (개정 노조법 대응)" },
  construction: { label: "건설·조선·제조", desc: "도급·산업안전 리스크 사업장" },
  mid: { label: "50~300인 중소·중견", desc: "법 개정 대응 여력이 부족한 성장 기업" },
  small: { label: "5인 미만~30인 소규모", desc: "근로기준법 단계 적용 대비 사업장" },
};

export const SEGMENT_IDS = Object.keys(SEGMENTS) as Segment[];

export const TEAM = [
  { role: "총괄 책임 노무사", name: "[성명]", focus: "노사관계·단체교섭" },
  { role: "담당 노무사", name: "[성명]", focus: "임금체계·인사제도" },
  { role: "지원 노무사", name: "[성명]", focus: "산업안전·급여 아웃소싱" },
];

export const TRACK_RECORD = [
  { year: "[연도]", client: "[업종·규모]", work: "원청 교섭 대응" },
  { year: "[연도]", client: "[업종·규모]", work: "임금체계 개편" },
];

export const NAV = [
  { href: "/laws", label: "노동법 변화" },
  { href: "/labor-union", label: "원청 교섭 대응" },
  { href: "/diagnosis", label: "리스크 자가진단" },
  { href: "/services", label: "자문 서비스" },
  { href: "/pricing", label: "자문료 견적" },
  { href: "/process", label: "수행 방법" },
  { href: "/proposal", label: "맞춤 제안서" },
];
