import type { Metadata } from "next";
import Link from "next/link";
import { PACKAGES, RETAINER_SCOPE, SEPARATE_SERVICES } from "@/data/services";
import { LAWS } from "@/data/laws";
import { Card, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "자문 서비스" };

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="4. 자문 서비스 범위"
        title="상시자문 + 특화 패키지 + 별도 업무"
        desc="기본 상시자문 위에 귀사에 필요한 특화 패키지를 더하는 구조입니다."
      />

      <Section title="상시자문 (기본 계약)">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {RETAINER_SCOPE.map((s) => (
            <Card key={s.title}>
              <p className="font-semibold text-brand">{s.title}</p>
              <p className="mt-2 text-sm text-ink-2">{s.desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="특화 패키지 (선택)">
        <div className="grid gap-4 md:grid-cols-2">
          {PACKAGES.map((p) => {
            const related = LAWS.filter((l) => l.packages.includes(p.id)).slice(0, 3);
            return (
              <Card key={p.id} className="flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand font-bold text-white">{p.id}</span>
                  <div>
                    <p className="font-bold">{p.name}</p>
                    <p className="text-xs text-ink-3">{p.target}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-ink-2">{p.summary}</p>
                <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-ink-3">수행 내용</p>
                    <ul className="mt-1 list-inside list-disc text-ink-2">
                      {p.tasks.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-ink-3">산출물</p>
                    <ul className="mt-1 list-inside list-disc text-ink-2">
                      {p.deliverables.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </div>
                </div>
                {related.length > 0 && (
                  <p className="mt-auto pt-4 text-xs text-ink-3">관련 법령: {related.map((l) => l.title).join(" · ")}</p>
                )}
              </Card>
            );
          })}
        </div>
      </Section>

      <Section title="별도 계약 업무">
        <ul className="grid gap-2 md:grid-cols-2">
          {SEPARATE_SERVICES.map((s) => (
            <li key={s} className="rounded-lg border border-line px-4 py-3 text-sm">{s}</li>
          ))}
        </ul>
        <Link href="/pricing" className="mt-6 inline-block rounded-lg bg-accent px-5 py-3 font-semibold text-white hover:bg-accent-strong">
          자문료 견적 계산하기 →
        </Link>
      </Section>
    </>
  );
}
