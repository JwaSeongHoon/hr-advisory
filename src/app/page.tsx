import Link from "next/link";
import { LAWS, PENALTIES } from "@/data/laws";
import { UNION_STATS } from "@/data/laborUnion";
import { SEGMENTS, SEGMENT_IDS, SITE } from "@/data/site";
import { Card, Section } from "@/components/ui";

const upcoming = LAWS.filter((l) => l.status === "upcoming" && l.sortKey && l.sortKey >= "2027-01-01").slice(0, 6);

const TOOLS = [
  { href: "/diagnosis", title: "리스크 자가진단", desc: "유형별 체크리스트로 3분 만에 우리 회사 노무 리스크를 확인합니다." },
  { href: "/pricing", title: "자문료 견적", desc: "인원과 필요한 패키지를 고르면 연간 예상 자문료를 계산합니다." },
  { href: "/proposal", title: "맞춤 제안서", desc: "진단·견적 결과를 반영한 제안서를 바로 만들고 PDF로 저장합니다." },
];

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-br from-brand to-brand-strong text-white">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="text-sm font-semibold text-teal-200">{SITE.baseDate} 기준 · 인사노무 상시자문</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">{SITE.tagline}</h1>
          <p className="mt-5 max-w-2xl text-lg text-blue-100">
            &ldquo;{SITE.keyMessage}&rdquo; — 시행일 기준으로 관리해 <strong className="text-white">몰라서 위반하는 일</strong>을 막고,
            분쟁 전에 제도를 정비합니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/diagnosis" className="rounded-lg bg-white px-5 py-3 font-semibold text-brand hover:bg-blue-50">
              무료 리스크 진단 시작
            </Link>
            <Link href="/laws" className="rounded-lg border border-white/40 px-5 py-3 font-semibold text-white hover:bg-white/10">
              2027 노동법 변화 보기
            </Link>
          </div>
        </div>
      </section>

      <Section title="개정 노동조합법 시행 9개월, 원청 기업의 현실" desc="하청 노조의 원청 대상 교섭 요구가 1,000건을 넘었습니다.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {UNION_STATS.map((s) => (
            <Card key={s.label}>
              <p className="text-sm text-ink-3">{s.label}</p>
              <p className="mt-2 text-3xl font-bold text-brand">{s.value}</p>
              <p className="mt-1 text-xs text-ink-3">{s.sub}</p>
            </Card>
          ))}
        </div>
        <Link href="/labor-union" className="mt-4 inline-block text-sm font-semibold text-accent hover:underline">
          판정 사례와 대응 전략 보기 →
        </Link>
      </Section>

      <Section title="2027년, 지금 준비해야 할 시행 사항">
        <ol className="grid gap-3 md:grid-cols-2">
          {upcoming.map((l) => (
            <li key={l.id} className="flex gap-4 rounded-xl border border-line p-4">
              <span className="w-24 shrink-0 font-bold text-accent">{l.date}</span>
              <div>
                <p className="font-semibold">{l.title}</p>
                <p className="mt-1 text-sm text-ink-2">{l.action}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="처벌은 이미 강화되었습니다">
        <div className="grid gap-3 md:grid-cols-2">
          {PENALTIES.map((p) => (
            <div key={p.act} className="flex items-start justify-between gap-4 rounded-xl border border-red-100 bg-red-50/50 p-4">
              <span className="text-sm font-medium">{p.act}</span>
              <span className="text-right text-sm font-bold text-red-700">{p.penalty}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="귀사 유형에 맞춘 자문">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SEGMENT_IDS.map((id) => (
            <Card key={id}>
              <p className="font-semibold text-brand">{SEGMENTS[id].label}</p>
              <p className="mt-2 text-sm text-ink-2">{SEGMENTS[id].desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="온라인으로 바로 확인하세요">
        <div className="grid gap-4 md:grid-cols-3">
          {TOOLS.map((t) => (
            <Link key={t.href} href={t.href} className="group rounded-xl border border-line p-6 transition hover:border-accent hover:shadow-sm">
              <p className="text-lg font-bold group-hover:text-accent">{t.title} →</p>
              <p className="mt-2 text-sm text-ink-2">{t.desc}</p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
