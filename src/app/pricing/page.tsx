import type { Metadata } from "next";
import { MARKET_REFERENCE, TIERS } from "@/data/pricing";
import { manwon } from "@/lib/format";
import { Notice, PageHeader, Section } from "@/components/ui";
import { QuoteCalculator } from "./QuoteCalculator";

export const metadata: Metadata = { title: "자문료 견적" };

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="7. 자문료 및 계약 조건"
        title="자문료 견적 계산기"
        desc="상시 근로자 수와 필요한 특화 패키지를 고르면 연간 예상 자문료를 계산합니다."
      />

      <Section>
        <QuoteCalculator />
      </Section>

      <Section title="상시자문 월 자문료 (부가세 별도)">
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="table-base">
            <thead><tr><th>상시 근로자 수</th><th>월 자문료</th><th>정기 방문</th></tr></thead>
            <tbody>
              {TIERS.map((t) => (
                <tr key={t.id}>
                  <td className="font-medium">{t.label}</td>
                  <td>{t.monthly === null ? "별도 협의" : manwon(t.monthly)}</td>
                  <td>{t.visits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-line p-5 text-sm">
            <p className="font-semibold">계약 조건</p>
            <ul className="mt-2 list-inside list-disc space-y-1 text-ink-2">
              <li>계약 기간 12개월 (자동 연장, 만료 1개월 전 해지 통보)</li>
              <li>12개월 계약 시 착수 진단 무상, 특화 패키지 10% 할인</li>
              <li>사건 대리: 착수금 + 성공보수 (상시자문 고객 할인)</li>
              <li>업무상 알게 된 정보는 비밀유지 의무 적용</li>
              <li>자문 의견은 제공받은 사실관계를 전제로 하며, 최종 의사결정은 귀사가 합니다.</li>
            </ul>
          </div>
          <div className="rounded-xl border border-line p-5 text-sm">
            <p className="font-semibold">시장 참고 사례</p>
            <ul className="mt-2 list-inside list-disc space-y-1 text-ink-2">
              {MARKET_REFERENCE.map((m) => <li key={m}>{m}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-4">
          <Notice>표시 금액은 예시입니다. 실제 자문료는 업무 범위·사업장 특성에 따라 상담 후 확정됩니다.</Notice>
        </div>
      </Section>
    </>
  );
}
