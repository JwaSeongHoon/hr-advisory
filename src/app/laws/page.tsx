import type { Metadata } from "next";
import { LAWS } from "@/data/laws";
import { Notice, PageHeader, Section } from "@/components/ui";
import { LawsExplorer } from "./LawsExplorer";

export const metadata: Metadata = { title: "노동법 변화 진단" };

const months = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];

export default function LawsPage() {
  const in2027 = LAWS.filter((l) => l.sortKey?.startsWith("2027"));
  return (
    <>
      <PageHeader
        eyebrow="1. 노동법 환경 변화 진단"
        title="2026~2027 노동법 시행일 캘린더"
        desc="2026년 시행 완료 사항, 2027년 시행 예정 사항, 입법 추진 과제를 한곳에서 확인하세요."
      />

      <Section title="2027년 시행일 한눈에 보기">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {months.map((m, i) => {
            const mm = String(i + 1).padStart(2, "0");
            const items = in2027.filter((l) => l.sortKey?.slice(5, 7) === mm);
            return (
              <div key={m} className={`min-h-24 rounded-lg border p-3 ${items.length ? "border-accent bg-accent-soft" : "border-line"}`}>
                <p className="text-sm font-bold text-ink-2">{m}</p>
                <ul className="mt-1 space-y-1">
                  {items.map((l) => (
                    <li key={l.id} className="text-xs leading-snug text-ink">
                      · {l.title}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>

      <Section title="전체 목록">
        <LawsExplorer />
        <div className="mt-6">
          <Notice>
            &lsquo;시행일 확인 필요&rsquo; 항목은 출처마다 시행일이 달라 시행령 확정 후 갱신됩니다. 입법 추진 과제는 국회 의결 결과에 따라
            내용이 달라질 수 있습니다.
          </Notice>
        </div>
      </Section>
    </>
  );
}
