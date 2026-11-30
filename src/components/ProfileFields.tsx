"use client";

import { SEGMENTS, SEGMENT_IDS } from "@/data/site";
import { PACKAGES } from "@/data/services";
import type { PackageId } from "@/data/types";
import { updateProfile, type Profile } from "@/lib/profile";

export function SegmentPicker({ profile }: { profile: Profile }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink-2">사업장 유형</legend>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {SEGMENT_IDS.map((id) => {
          const active = profile.segment === id;
          return (
            <label
              key={id}
              className={`cursor-pointer rounded-lg border p-3 text-sm transition ${active ? "border-brand bg-brand-soft" : "border-line hover:border-brand"}`}
            >
              <input
                type="radio"
                name="segment"
                className="sr-only"
                checked={active}
                onChange={() => updateProfile({ segment: id })}
              />
              <span className="block font-semibold">{SEGMENTS[id].label}</span>
              <span className="mt-0.5 block text-xs text-ink-3">{SEGMENTS[id].desc}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function HeadcountInput({ profile }: { profile: Profile }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-ink-2">상시 근로자 수</span>
      <div className="mt-2 flex items-center gap-2">
        <input
          type="number"
          min={1}
          max={100000}
          value={profile.headcount}
          onChange={(e) => updateProfile({ headcount: Math.max(1, Number(e.target.value) || 1) })}
          className="w-32 rounded-md border border-line px-3 py-2 outline-none focus:border-brand"
        />
        <span className="text-sm text-ink-3">명</span>
      </div>
    </label>
  );
}

export function PackagePicker({ profile, recommended = [] }: { profile: Profile; recommended?: PackageId[] }) {
  const toggle = (id: PackageId) =>
    updateProfile((p) => ({
      packages: p.packages.includes(id) ? p.packages.filter((x) => x !== id) : [...p.packages, id].sort(),
    }));
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink-2">특화 패키지 (선택)</legend>
      <div className="mt-2 space-y-2">
        {PACKAGES.map((p) => (
          <label key={p.id} className="flex cursor-pointer items-start gap-3 rounded-lg border border-line p-3 text-sm hover:border-brand">
            <input type="checkbox" className="mt-1 accent-brand" checked={profile.packages.includes(p.id)} onChange={() => toggle(p.id)} />
            <span>
              <span className="font-semibold">
                {p.id}. {p.name}
              </span>
              {recommended.includes(p.id) && <span className="ml-2 rounded bg-accent-soft px-1.5 py-0.5 text-xs font-semibold text-accent-strong">진단 추천</span>}
              <span className="block text-xs text-ink-3">{p.target} · {p.summary}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
