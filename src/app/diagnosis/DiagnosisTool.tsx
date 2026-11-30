"use client";

import Link from "next/link";
import { PACKAGE_MAP } from "@/data/services";
import { diagnose } from "@/lib/diagnose";
import { updateProfile, useProfile } from "@/lib/profile";
import { SegmentPicker } from "@/components/ProfileFields";

const TONE = {
  high: "bg-red-50 text-red-800 border-red-200",
  mid: "bg-amber-50 text-amber-900 border-amber-200",
  low: "bg-accent-soft text-accent-strong border-teal-200",
};

export function DiagnosisTool() {
  const profile = useProfile();
  const result = diagnose(profile.segment, profile.answers);

  const answer = (id: string, value: "yes" | "no") => updateProfile((p) => ({ answers: { ...p.answers, [id]: value } }));

  const applyRecommendation = () =>
    updateProfile((p) => ({ packages: [...new Set([...p.packages, ...result.recommended])].sort() }));

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="space-y-6">
        <SegmentPicker profile={profile} />

        <ol className="space-y-3">
          {result.questions.map((q, i) => {
            const a = profile.answers[q.id];
            const risky = a === q.riskIf;
            return (
              <li key={q.id} className={`rounded-xl border p-4 ${risky ? "border-red-200 bg-red-50/40" : "border-line"}`}>
                <p className="text-sm font-medium">
                  <span className="mr-2 text-ink-3">{i + 1}.</span>
                  {q.question}
                  {q.segments.length > 0 && <span className="ml-2 rounded bg-brand-soft px-1.5 py-0.5 text-xs text-brand">유형별</span>}
                </p>
                <div className="mt-3 flex gap-2" role="radiogroup" aria-label={q.question}>
                  {(["yes", "no"] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      role="radio"
                      aria-checked={a === v}
                      onClick={() => answer(q.id, v)}
                      className={`rounded-md border px-4 py-1.5 text-sm ${a === v ? "border-brand bg-brand text-white" : "border-line hover:border-brand"}`}
                    >
                      {v === "yes" ? "예" : "아니요"}
                    </button>
                  ))}
                </div>
                {risky && <p className="mt-2 text-xs text-red-700">⚠ {q.why}</p>}
              </li>
            );
          })}
        </ol>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-xl border border-line p-5">
          <p className="text-sm text-ink-3">
            응답 {result.answeredCount} / {result.questions.length}
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded bg-gray-100">
            <div className="h-full bg-brand transition-all" style={{ width: `${(result.answeredCount / result.questions.length) * 100}%` }} />
          </div>

          <div className={`mt-5 rounded-lg border p-4 ${TONE[result.level.tone]}`}>
            <p className="text-sm">리스크 수준</p>
            <p className="text-2xl font-bold">{result.level.label}</p>
            <p className="mt-1 text-sm">
              위험 점수 {result.score} / {result.max}
            </p>
            <p className="mt-2 text-sm">{result.level.message}</p>
          </div>

          {result.recommended.length > 0 && (
            <div className="mt-5">
              <p className="text-sm font-semibold">추천 패키지</p>
              <ul className="mt-2 space-y-1 text-sm">
                {result.recommended.map((id) => (
                  <li key={id}>
                    <span className="font-semibold text-brand">{id}.</span> {PACKAGE_MAP[id].name}
                  </li>
                ))}
              </ul>
              <button type="button" onClick={applyRecommendation} className="mt-3 w-full rounded-md border border-brand px-3 py-2 text-sm font-semibold text-brand hover:bg-brand-soft">
                추천 패키지를 견적·제안서에 반영
              </button>
            </div>
          )}

          <div className="mt-4 grid gap-2">
            <Link href="/pricing" className="rounded-md bg-accent px-3 py-2 text-center text-sm font-semibold text-white hover:bg-accent-strong">
              자문료 견적 보기 →
            </Link>
            <Link href="/proposal" className="rounded-md bg-brand px-3 py-2 text-center text-sm font-semibold text-white hover:bg-brand-strong">
              맞춤 제안서 만들기 →
            </Link>
            <button type="button" onClick={() => updateProfile({ answers: {} })} className="text-xs text-ink-3 underline">
              응답 초기화
            </button>
          </div>
        </div>
        <p className="mt-3 text-xs text-ink-3">응답은 이 브라우저에만 저장되며 서버로 전송되지 않습니다.</p>
      </aside>
    </div>
  );
}
