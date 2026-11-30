import type { Metadata } from "next";
import Link from "next/link";
import { DISPUTE_STAGES, UNION_CASES, UNION_PREP, UNION_STATS } from "@/data/laborUnion";
import { PACKAGE_MAP } from "@/data/services";
import { Badge, Card, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "원청 교섭 대응" };

export default function LaborUnionPage() {
  const pkg = PACKAGE_MAP.A;
  return (
    <>
      <PageHeader
        eyebrow="2. 개정 노동조합법(노란봉투법)"
        title="시행 9개월, 원청 기업의 현실"
        desc="근로조건을 실질적으로 지배·결정하는 원청도 사용자로 인정됩니다. 교섭에 응하는 방식 자체가 법적 리스크가 됩니다."
      />

      <Section title="숫자로 본 현황">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {UNION_STATS.map((s) => (
            <Card key={s.label}>
              <p className="text-sm text-ink-3">{s.label}</p>
              <p className="mt-2 text-3xl font-bold text-brand">{s.value}</p>
              <p className="mt-1 text-xs text-ink-3">{s.sub}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="주요 판정·결정 사례" desc="판단 기준은 아직 정해지지 않았습니다. 사건마다 '실질적 지배력'을 입증하고 반박하는 증거를 갖췄는지가 결과를 가릅니다.">
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="table-base">
            <thead>
              <tr><th>기관</th><th>사건</th><th>결과</th></tr>
            </thead>
            <tbody>
              {UNION_CASES.map((c) => (
                <tr key={c.case}>
                  <td className="whitespace-nowrap font-medium">{c.body}</td>
                  <td>{c.case}</td>
                  <td>
                    <Badge tone={c.tone === "recognized" ? "danger" : "brand"}>{c.tone === "recognized" ? "사용자성 인정" : "원청 측 유리"}</Badge>
                    <span className="ml-2 text-ink-2">{c.result}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="분쟁은 4단계로 전개됩니다">
        <ol className="grid gap-3 md:grid-cols-4">
          {DISPUTE_STAGES.map((s) => (
            <li key={s.step} className="relative rounded-xl border border-line p-5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-sm font-bold text-white">{s.step}</span>
              <p className="mt-3 font-semibold">{s.title}</p>
              <p className="mt-1 text-sm text-ink-2">{s.desc}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">
          <strong>리스크:</strong> 교섭 의제가 하청의 인사·노무 관리까지 넓어지면 교섭 기록이 <strong>불법파견의 증거</strong>로 쓰일 수 있습니다.
        </p>
      </Section>

      <Section title="지금 준비할 것">
        <ul className="grid gap-3 md:grid-cols-2">
          {UNION_PREP.map((p) => (
            <li key={p} className="flex gap-3 rounded-xl border border-line p-4 text-sm">
              <span className="text-accent">✓</span>
              {p}
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="rounded-2xl bg-brand p-8 text-white">
          <p className="text-sm font-semibold text-teal-200">특화 패키지 {pkg.id}</p>
          <h2 className="mt-1 text-2xl font-bold">{pkg.name}</h2>
          <p className="mt-2 text-blue-100">{pkg.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {pkg.tasks.map((t) => (
              <li key={t} className="rounded-full bg-white/10 px-3 py-1 text-sm">{t}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/diagnosis" className="rounded-lg bg-white px-4 py-2 font-semibold text-brand">원청 리스크 진단하기</Link>
            <Link href="/contact" className="rounded-lg border border-white/40 px-4 py-2 font-semibold">상담 신청</Link>
          </div>
        </div>
      </Section>
    </>
  );
}
