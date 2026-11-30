"use client";

import { useMemo, useState } from "react";
import { LAWS, STATUS_LABEL } from "@/data/laws";
import { SEGMENTS, SEGMENT_IDS } from "@/data/site";
import type { LawStatus, Segment } from "@/data/types";
import { LawTable, sortLaws } from "@/components/LawTable";

const STATUSES: LawStatus[] = ["enforced", "upcoming", "pending"];

export function LawsExplorer() {
  const [status, setStatus] = useState<LawStatus | "all">("all");
  const [segment, setSegment] = useState<Segment | "all">("all");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const q = query.trim();
    return sortLaws(
      LAWS.filter(
        (l) =>
          (status === "all" || l.status === status) &&
          (segment === "all" || l.segments.length === 0 || l.segments.includes(segment)) &&
          (!q || `${l.title} ${l.detail} ${l.action}`.includes(q)),
      ),
    );
  }, [status, segment, query]);

  const chip = (active: boolean) =>
    `rounded-full border px-3 py-1.5 text-sm transition ${active ? "border-brand bg-brand text-white" : "border-line text-ink-2 hover:border-brand"}`;

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-xl border border-line bg-gray-50 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-12 text-sm font-semibold text-ink-3">상태</span>
          <button type="button" className={chip(status === "all")} onClick={() => setStatus("all")}>전체</button>
          {STATUSES.map((s) => (
            <button type="button" key={s} className={chip(status === s)} onClick={() => setStatus(s)}>
              {STATUS_LABEL[s]}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-12 text-sm font-semibold text-ink-3">유형</span>
          <button type="button" className={chip(segment === "all")} onClick={() => setSegment("all")}>전체</button>
          {SEGMENT_IDS.map((s) => (
            <button type="button" key={s} className={chip(segment === s)} onClick={() => setSegment(s)}>
              {SEGMENTS[s].label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2">
          <span className="w-12 text-sm font-semibold text-ink-3">검색</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="예: 연차, 최저임금, 도급"
            className="w-full max-w-sm rounded-md border border-line bg-white px-3 py-2 text-sm outline-none focus:border-brand"
          />
        </label>
      </div>
      <p className="mt-4 text-sm text-ink-3">{items.length}건</p>
      <div className="mt-2">
        <LawTable items={items} />
      </div>
    </div>
  );
}
