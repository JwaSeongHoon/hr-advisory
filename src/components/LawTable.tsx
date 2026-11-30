import type { LawItem } from "@/data/types";
import { SEGMENTS } from "@/data/site";
import { Badge, StatusBadge } from "./ui";

export function LawTable({ items, showSegments = true }: { items: LawItem[]; showSegments?: boolean }) {
  if (items.length === 0) return <p className="py-6 text-center text-sm text-ink-3">해당 조건의 항목이 없습니다.</p>;
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="table-base">
        <thead>
          <tr>
            <th>시행일</th>
            <th>내용</th>
            <th>기업 대응</th>
            {showSegments && <th>대상</th>}
          </tr>
        </thead>
        <tbody>
          {items.map((l) => (
            <tr key={l.id} className="avoid-break">
              <td className="whitespace-nowrap">
                <div className="font-semibold">{l.date}</div>
                <div className="mt-1 flex flex-wrap gap-1">
                  <StatusBadge status={l.status} />
                  {l.uncertain && <Badge tone="warn">시행일 확인 필요</Badge>}
                </div>
              </td>
              <td>
                <div className="font-semibold text-ink">{l.title}</div>
                <div className="mt-1 text-ink-2">{l.detail}</div>
                {l.penalty && <div className="mt-1 text-xs font-medium text-red-700">위반 시: {l.penalty}</div>}
              </td>
              <td className="text-ink-2">{l.action}</td>
              {showSegments && (
                <td className="text-xs text-ink-3">
                  {l.segments.length === 0 ? "전 사업장" : l.segments.map((s) => SEGMENTS[s].label).join(", ")}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function sortLaws(items: LawItem[]) {
  return [...items].sort((a, b) => (a.sortKey ?? "9999").localeCompare(b.sortKey ?? "9999"));
}
