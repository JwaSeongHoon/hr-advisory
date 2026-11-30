"use client";

import { useSyncExternalStore } from "react";
import { LAWS, PENALTIES } from "@/data/laws";
import { DISPUTE_STAGES, UNION_CASES, UNION_STATS } from "@/data/laborUnion";
import { PHASES, ROADMAP_2027 } from "@/data/process";
import { PACKAGE_MAP, RETAINER_SCOPE, SEPARATE_SERVICES } from "@/data/services";
import { SEGMENTS, SITE, TEAM } from "@/data/site";
import { SOURCES } from "@/data/sources";
import { diagnose } from "@/lib/diagnose";
import { calcQuote } from "@/lib/quote";
import { resetProfile, updateProfile, useProfile } from "@/lib/profile";
import { HeadcountInput, PackagePicker, SegmentPicker } from "@/components/ProfileFields";
import { LawTable, sortLaws } from "@/components/LawTable";
import { QuoteTable } from "@/components/QuoteTable";

const noopSubscribe = () => () => {};
const monthNow = () => new Date().toLocaleDateString("ko-KR", { year: "numeric", month: "long" });

/** 제안일 — 프리렌더 시점이 아닌 열람 시점의 월을 표시 */
function useClientMonth() {
  return useSyncExternalStore(noopSubscribe, monthNow, () => "");
}

function H2({ n, children }: { n: number | string; children: React.ReactNode }) {
  return (
    <h2 className="mt-10 border-b-2 border-brand pb-2 text-xl font-bold text-brand">
      {n}. {children}
    </h2>
  );
}

export function ProposalBuilder() {
  const profile = useProfile();
  const client = profile.companyName.trim() || "[고객사명]";
  const firm = profile.firmName.trim() || SITE.firmName;
  const seg = profile.segment;
  const diag = diagnose(seg, profile.answers);
  const quote = calcQuote(profile);
  const showUnion = seg === "prime" || seg === "construction";
  const relevant = (status: "enforced" | "upcoming" | "pending") =>
    sortLaws(LAWS.filter((l) => l.status === status && (l.segments.length === 0 || l.segments.includes(seg))));
  const today = useClientMonth();
  let n = 0;
  const next = () => ++n;

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      {/* ── 입력 패널 ── */}
      <aside className="space-y-5 print:hidden lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-2">
        <label className="block">
          <span className="text-sm font-semibold text-ink-2">고객사명</span>
          <input
            value={profile.companyName}
            onChange={(e) => updateProfile({ companyName: e.target.value })}
            placeholder="예: ○○산업(주)"
            className="mt-2 w-full rounded-md border border-line px-3 py-2 outline-none focus:border-brand"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-ink-2">제안사명</span>
          <input
            value={profile.firmName}
            onChange={(e) => updateProfile({ firmName: e.target.value })}
            placeholder={SITE.firmName}
            className="mt-2 w-full rounded-md border border-line px-3 py-2 outline-none focus:border-brand"
          />
        </label>
        <HeadcountInput profile={profile} />
        <SegmentPicker profile={profile} />
        <PackagePicker profile={profile} recommended={diag.recommended} />
        <div className="grid gap-2">
          <button type="button" onClick={() => window.print()} className="rounded-md bg-brand px-4 py-2.5 font-semibold text-white hover:bg-brand-strong">
            PDF로 저장 / 인쇄
          </button>
          <button
            type="button"
            onClick={() => confirm("입력한 고객 정보와 진단 응답을 모두 지울까요?") && resetProfile()}
            className="text-xs text-ink-3 underline"
          >
            입력 초기화
          </button>
        </div>
      </aside>

      {/* ── 제안서 본문 ── */}
      <article className="rounded-xl border border-line bg-white p-8 shadow-sm print:border-0 print:p-0 print:shadow-none md:p-12">
        <header className="border-b border-line pb-10 text-center">
          <p className="text-sm font-semibold text-accent">인사노무 상시자문 제안서</p>
          <h1 className="mt-3 text-3xl font-bold leading-snug">{SITE.tagline}</h1>
          <p className="mt-8 text-lg">
            <strong>{client}</strong> 귀중
          </p>
          <p className="mt-1 text-ink-2">
            제안사 {firm} · {today}
          </p>
          <p className="mt-1 text-xs text-ink-3">
            {SEGMENTS[seg].label} · 상시 근로자 {profile.headcount.toLocaleString("ko-KR")}명
          </p>
        </header>

        <section className="mt-8 space-y-3 text-[15px] leading-relaxed text-ink-2">
          <p>{client} 대표님과 인사 담당자께 감사드립니다.</p>
          <p>
            2026년 노동법은 거의 매달 바뀌었습니다. 3월 개정 노동조합법 시행 이후 원청을 상대로 한 하청 노조의 교섭 요구가 1,000건을
            넘어섰고, 임금·퇴직급여 체불 처벌도 징역 5년·벌금 5천만 원 이하로 강화되었습니다. 2027년에는 최저임금 인상, 도급 임금 구분지급,
            위험성평가 과태료, 연차휴가 분할 사용이 차례로 시행되고 정년연장과 포괄임금제 금지도 입법을 앞두고 있습니다.
          </p>
          <p>
            <strong className="text-ink">{firm}</strong>은 이 변화를 시행일 기준으로 관리하여 {client}이(가) &ldquo;몰라서 위반하는&rdquo;
            일을 막고, 분쟁이 생기기 전에 제도를 정비하도록 돕겠습니다.
          </p>
        </section>

        <H2 n={next()}>노동법 환경 변화 진단</H2>
        <p className="mt-3 text-sm text-ink-3">{SEGMENTS[seg].label}에 해당하는 항목만 추렸습니다.</p>
        <h3 className="mt-5 font-semibold">2027년 시행 예정 사항</h3>
        <div className="mt-2"><LawTable items={relevant("upcoming")} showSegments={false} /></div>
        <h3 className="mt-6 font-semibold">입법 추진 과제 (2026년 11월 말 기준)</h3>
        <div className="mt-2"><LawTable items={relevant("pending")} showSegments={false} /></div>
        <h3 className="mt-6 font-semibold">2026년 시행 완료 사항</h3>
        <div className="mt-2"><LawTable items={relevant("enforced")} showSegments={false} /></div>

        {showUnion && (
          <div className="print-break">
            <H2 n={next()}>개정 노동조합법 시행 9개월: 원청 기업의 현실</H2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {UNION_STATS.map((s) => (
                <li key={s.label} className="rounded-lg bg-brand-soft p-3 text-sm">
                  <span className="text-ink-3">{s.label}</span>
                  <strong className="ml-2 text-brand">{s.value}</strong>
                  <span className="block text-xs text-ink-3">{s.sub}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 overflow-x-auto rounded-xl border border-line">
              <table className="table-base">
                <thead><tr><th>기관</th><th>사건</th><th>결과</th></tr></thead>
                <tbody>
                  {UNION_CASES.map((c) => (
                    <tr key={c.case}><td className="whitespace-nowrap">{c.body}</td><td>{c.case}</td><td>{c.result}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-ink-2">
              분쟁 전개: {DISPUTE_STAGES.map((s) => `${s.step}) ${s.title}`).join(" → ")}. 교섭 의제가 하청의 인사·노무 관리까지 넓어지면
              교섭 기록이 불법파견의 증거로 쓰일 수 있습니다.
            </p>
          </div>
        )}

        <div className="print-break">
          <H2 n={next()}>{client} 리스크 진단 결과</H2>
          {diag.answeredCount === 0 ? (
            <>
              <p className="mt-3 text-sm text-ink-2">착수 진단 시 아래 항목을 점검합니다.</p>
              <ul className="mt-3 space-y-1 text-sm">
                {diag.questions.map((q) => <li key={q.id}>☐ {q.question}</li>)}
              </ul>
            </>
          ) : (
            <>
              <p className="mt-3 text-sm">
                자가진단 {diag.answeredCount}/{diag.questions.length}개 문항 응답 · 리스크 수준 <strong>{diag.level.label}</strong> (위험 점수 {diag.score}/{diag.max}) —{" "}
                {diag.level.message}
              </p>
              {diag.flagged.length > 0 && (
                <div className="mt-3 overflow-x-auto rounded-xl border border-line">
                  <table className="table-base">
                    <thead><tr><th>점검 항목</th><th>리스크</th><th>대응 패키지</th></tr></thead>
                    <tbody>
                      {diag.flagged.map((q) => (
                        <tr key={q.id} className="avoid-break">
                          <td>{q.question}</td>
                          <td className="text-red-700">{q.why}</td>
                          <td className="whitespace-nowrap">{q.packages.map((p) => `${p}. ${PACKAGE_MAP[p].name}`).join(", ")}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>

        <H2 n={next()}>자문 서비스 범위</H2>
        <h3 className="mt-4 font-semibold">상시자문 (기본 계약)</h3>
        <ul className="mt-2 space-y-1 text-sm">
          {RETAINER_SCOPE.map((s) => <li key={s.title}><strong>{s.title}</strong> — {s.desc}</li>)}
        </ul>
        {profile.packages.length > 0 && (
          <>
            <h3 className="mt-5 font-semibold">제안 특화 패키지</h3>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {profile.packages.map((id) => {
                const p = PACKAGE_MAP[id];
                return (
                  <div key={id} className="avoid-break rounded-lg border border-line p-4 text-sm">
                    <p className="font-bold text-brand">{p.id}. {p.name}</p>
                    <p className="mt-1 text-ink-2">{p.summary}</p>
                    <p className="mt-2 text-xs text-ink-3">수행: {p.tasks.join(" · ")}</p>
                    <p className="text-xs text-ink-3">산출물: {p.deliverables.join(" · ")}</p>
                  </div>
                );
              })}
            </div>
          </>
        )}
        <h3 className="mt-5 font-semibold">별도 계약 업무</h3>
        <p className="mt-1 text-sm text-ink-2">{SEPARATE_SERVICES.join(" / ")}</p>

        <div className="print-break">
          <H2 n={next()}>수행 방법론 및 일정</H2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-line">
            <table className="table-base">
              <thead><tr><th>단계</th><th>기간</th><th>주요 활동</th><th>산출물</th></tr></thead>
              <tbody>
                {PHASES.map((p) => (
                  <tr key={p.step}><td className="whitespace-nowrap font-medium">{p.step}. {p.title}</td><td className="whitespace-nowrap">{p.period}</td><td>{p.activities}</td><td>{p.output}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="mt-5 font-semibold">2027년 상반기 실행 일정</h3>
          <ul className="mt-2 space-y-1 text-sm">
            {ROADMAP_2027.map((r) => <li key={r.month}><strong className="inline-block w-20 text-brand">{r.month}</strong>{r.task}</li>)}
          </ul>
        </div>

        <H2 n={next()}>수행 조직</H2>
        <ul className="mt-3 space-y-1 text-sm">
          {TEAM.map((t) => <li key={t.role}><strong>{t.role}</strong> {t.name} — {t.focus}</li>)}
          <li className="text-ink-3">전담 노무사 지정, 문의 후 {SITE.responseSla} 이내 1차 회신</li>
        </ul>

        <div className="avoid-break">
          <H2 n={next()}>자문료 및 계약 조건</H2>
          <div className="mt-4"><QuoteTable quote={quote} /></div>
          <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-ink-2">
            <li>계약 기간 12개월 (자동 연장, 만료 1개월 전 해지 통보)</li>
            <li>사건 대리는 착수금 + 성공보수로 별도 산정 (상시자문 고객 할인)</li>
            <li>업무상 알게 된 정보는 비밀유지 의무 적용 · 최종 의사결정은 귀사가 합니다.</li>
          </ul>
        </div>

        <div className="print-break">
          <H2 n="부록">처벌 강화 요약 및 근거 자료</H2>
          <ul className="mt-3 space-y-1 text-sm">
            {PENALTIES.map((p) => <li key={p.act}>{p.act}: <strong>{p.penalty}</strong></li>)}
          </ul>
          <ol className="mt-4 list-inside list-decimal space-y-0.5 text-xs text-ink-3">
            {SOURCES.map((s) => <li key={s.url}>{s.title} — {s.url}</li>)}
          </ol>
          <p className="mt-6 text-xs text-ink-3">
            본 제안서의 법령 정보는 {SITE.baseDate} 기준 공개 자료를 바탕으로 했으며, 시행령·고시 확정에 따라 달라질 수 있습니다.
          </p>
        </div>
      </article>
    </div>
  );
}
