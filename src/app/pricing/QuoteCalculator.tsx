"use client";

import Link from "next/link";
import { calcQuote } from "@/lib/quote";
import { diagnose } from "@/lib/diagnose";
import { updateProfile, useProfile } from "@/lib/profile";
import { HeadcountInput, PackagePicker } from "@/components/ProfileFields";
import { QuoteTable } from "@/components/QuoteTable";
import { manwon } from "@/lib/format";

export function QuoteCalculator() {
  const profile = useProfile();
  const quote = calcQuote(profile);
  const { recommended } = diagnose(profile.segment, profile.answers);

  return (
    <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
      <div className="space-y-6">
        <HeadcountInput profile={profile} />
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="accent-brand"
            checked={profile.annualContract}
            onChange={(e) => updateProfile({ annualContract: e.target.checked })}
          />
          12개월 계약 (착수 진단 무상 + 패키지 10% 할인)
        </label>
        <PackagePicker profile={profile} recommended={recommended} />
      </div>

      <div>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-sm text-ink-3">적용 구간</p>
            <p className="text-2xl font-bold">
              {quote.tier.label} · {quote.monthly === null ? "별도 협의" : `월 ${manwon(quote.monthly)}`}
            </p>
          </div>
          <Link href="/proposal" className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-strong">
            이 견적으로 제안서 만들기 →
          </Link>
        </div>
        <QuoteTable quote={quote} />
      </div>
    </div>
  );
}
