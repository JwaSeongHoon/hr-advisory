import { CONTRACT } from "@/data/pricing";
import { manwon, won } from "@/lib/format";
import type { Quote } from "@/lib/quote";

export function QuoteTable({ quote }: { quote: Quote }) {
  const custom = quote.monthly === null;
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="table-base">
        <thead>
          <tr><th>항목</th><th>산정 근거</th><th className="text-right">금액(부가세 별도)</th></tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-medium">상시자문 ({quote.tier.label})</td>
            <td className="text-ink-2">{custom ? "300인 이상 별도 협의" : `월 ${manwon(quote.monthly!)} × ${CONTRACT.months}개월 · 정기 방문 ${quote.tier.visits}`}</td>
            <td className="text-right font-semibold">{custom ? "협의" : won(quote.annualRetainer!)}</td>
          </tr>
          {quote.lines.map((l) => (
            <tr key={l.id}>
              <td className="font-medium">패키지 {l.id}. {l.name}</td>
              <td className="text-ink-2">
                {l.note}
                {quote.freeAudit && l.base !== null && ` · 12개월 계약 ${CONTRACT.packageDiscount * 100}% 할인`}
              </td>
              <td className="text-right font-semibold">
                {l.final === null ? "견적" : (
                  <>
                    {l.base !== l.final && <span className="mr-2 text-xs font-normal text-ink-3 line-through">{won(l.base!)}</span>}
                    {won(l.final)}
                  </>
                )}
              </td>
            </tr>
          ))}
          {quote.freeAudit && (
            <tr>
              <td className="font-medium">착수 진단 (1단계)</td>
              <td className="text-ink-2">12개월 계약 혜택</td>
              <td className="text-right font-semibold text-accent">무상 <span className="text-xs font-normal text-ink-3 line-through">{won(CONTRACT.freeAuditValue)}</span></td>
            </tr>
          )}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={2} className="font-semibold">연간 합계 (부가세 별도)</td>
            <td className="text-right text-lg font-bold text-brand">{quote.subtotal === null ? "협의" : won(quote.subtotal)}</td>
          </tr>
          {quote.total !== null && (
            <tr>
              <td colSpan={2} className="text-ink-3">부가세 포함</td>
              <td className="text-right text-ink-2">{won(quote.total)}</td>
            </tr>
          )}
        </tfoot>
      </table>
    </div>
  );
}
