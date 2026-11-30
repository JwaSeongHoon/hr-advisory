import type { Metadata } from "next";
import { PHASES, ROADMAP_2027 } from "@/data/process";
import { SITE, TEAM, TRACK_RECORD } from "@/data/site";
import { Card, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "수행 방법" };

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        eyebrow="5~6. 수행 방법론 · 수행 조직"
        title="진단 → 정비 → 상시 자문 → 연말 점검"
        desc="계약 첫 달 리스크를 진단하고, 2027 시행일 전에 규정을 정비한 뒤, 매년 차년도 로드맵을 드립니다."
      />

      <Section title="4단계 수행 방법론">
        <ol className="grid gap-4 md:grid-cols-4">
          {PHASES.map((p) => (
            <li key={p.step} className="rounded-xl border border-line p-5">
              <p className="text-sm font-semibold text-accent">{p.step}단계 · {p.period}</p>
              <p className="mt-1 text-lg font-bold">{p.title}</p>
              <p className="mt-2 text-sm text-ink-2">{p.activities}</p>
              <p className="mt-3 rounded-md bg-brand-soft px-3 py-2 text-sm font-medium text-brand">산출물: {p.output}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="2027년 상반기 실행 일정 (1월 착수 기준 예시)">
        <ol className="relative space-y-4 border-l-2 border-brand-soft pl-6">
          {ROADMAP_2027.map((r) => (
            <li key={r.month} className="relative">
              <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-brand" />
              <p className="font-bold text-brand">{r.month}</p>
              <p className="text-sm text-ink-2">{r.task}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="수행 조직" desc={`전담 노무사를 지정하며, 문의 후 ${SITE.responseSla} 이내 1차 회신합니다.`}>
        <div className="grid gap-4 md:grid-cols-3">
          {TEAM.map((t) => (
            <Card key={t.role}>
              <p className="text-sm text-ink-3">{t.role}</p>
              <p className="mt-1 text-lg font-bold">{t.name}</p>
              <p className="mt-1 text-sm text-ink-2">{t.focus}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="주요 수행 실적">
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="table-base">
            <thead><tr><th>연도</th><th>고객 유형</th><th>수행 내용</th></tr></thead>
            <tbody>
              {TRACK_RECORD.map((r, i) => (
                <tr key={i}><td>{r.year}</td><td>{r.client}</td><td>{r.work}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
