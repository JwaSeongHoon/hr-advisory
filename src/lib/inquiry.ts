import { SEGMENT_IDS } from "@/data/site";
import type { Segment } from "@/data/types";

export interface Inquiry {
  company: string;
  name: string;
  email: string;
  phone: string;
  headcount: number;
  segment: Segment;
  message: string;
  agree: boolean;
}

export type InquiryErrors = Partial<Record<keyof Inquiry, string>>;

/** 클라이언트·서버 공용 검증 */
export function validateInquiry(input: Partial<Inquiry>): InquiryErrors {
  const e: InquiryErrors = {};
  if (!input.company?.trim()) e.company = "회사명을 입력하세요.";
  if (!input.name?.trim()) e.name = "담당자명을 입력하세요.";
  if (!input.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) e.email = "올바른 이메일을 입력하세요.";
  if (input.phone && !/^[0-9+\-\s()]{7,20}$/.test(input.phone)) e.phone = "연락처 형식을 확인하세요.";
  if (!input.headcount || input.headcount < 1) e.headcount = "근로자 수를 입력하세요.";
  if (!input.segment || !SEGMENT_IDS.includes(input.segment)) e.segment = "사업장 유형을 선택하세요.";
  if ((input.message?.length ?? 0) > 2000) e.message = "2,000자 이내로 입력하세요.";
  if (!input.agree) e.agree = "개인정보 수집·이용에 동의해야 합니다.";
  return e;
}
