import { CONTRACT, PACKAGE_PRICE, TIERS, type Tier } from "@/data/pricing";
import { PACKAGE_MAP } from "@/data/services";
import type { PackageId } from "@/data/types";

export function tierFor(headcount: number): Tier {
  const n = Math.max(1, Math.floor(headcount || 1));
  return TIERS.find((t) => n >= t.min && (t.max === null || n < t.max)) ?? TIERS[TIERS.length - 1];
}

export interface QuoteLine {
  id: PackageId;
  name: string;
  /** 할인 전 연간(또는 1회) 금액. null = 견적 */
  base: number | null;
  final: number | null;
  note: string;
}

export interface Quote {
  tier: Tier;
  monthly: number | null;
  annualRetainer: number | null;
  lines: QuoteLine[];
  packageTotal: number;
  subtotal: number | null;
  vat: number | null;
  total: number | null;
  freeAudit: boolean;
}

export function calcQuote(input: { headcount: number; packages: PackageId[]; annualContract: boolean }): Quote {
  const tier = tierFor(input.headcount);
  const monthly = tier.monthly;
  const annualRetainer = monthly === null ? null : monthly * CONTRACT.months;
  const discount = input.annualContract ? CONTRACT.packageDiscount : 0;

  const lines: QuoteLine[] = input.packages.map((id) => {
    const price = PACKAGE_PRICE[id];
    let base: number | null = null;
    let note = "별도 견적";
    if (price.from !== null) {
      if (price.unit === "인/월") {
        base = price.from * Math.max(1, Math.floor(input.headcount)) * CONTRACT.months;
        note = `${price.from.toLocaleString("ko-KR")}원 × ${input.headcount}명 × 12개월`;
      } else {
        base = price.from;
        note = "착수가 기준(범위에 따라 변동)";
      }
    }
    const final = base === null ? null : Math.round(base * (1 - discount));
    return { id, name: PACKAGE_MAP[id].name, base, final, note };
  });

  const packageTotal = lines.reduce((s, l) => s + (l.final ?? 0), 0);
  const subtotal = annualRetainer === null ? null : annualRetainer + packageTotal;
  const vat = subtotal === null ? null : Math.round(subtotal * CONTRACT.vat);
  const total = subtotal === null || vat === null ? null : subtotal + vat;

  return { tier, monthly, annualRetainer, lines, packageTotal, subtotal, vat, total, freeAudit: input.annualContract };
}
