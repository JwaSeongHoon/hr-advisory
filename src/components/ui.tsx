import type { ReactNode } from "react";
import type { LawStatus } from "@/data/types";
import { STATUS_LABEL } from "@/data/laws";

export function PageHeader({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: ReactNode }) {
  return (
    <div className="border-b border-line bg-gradient-to-b from-brand-soft to-white print:hidden">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <p className="text-sm font-semibold text-accent">{eyebrow}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink md:text-4xl">{title}</h1>
        {desc && <p className="mt-3 max-w-3xl text-ink-2">{desc}</p>}
      </div>
    </div>
  );
}

export function Section({ title, desc, children, id }: { title?: string; desc?: ReactNode; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-10">
      {title && <h2 className="text-xl font-bold text-ink md:text-2xl">{title}</h2>}
      {desc && <p className="mt-2 text-ink-2">{desc}</p>}
      <div className={title || desc ? "mt-6" : ""}>{children}</div>
    </section>
  );
}

const STATUS_STYLE: Record<LawStatus, string> = {
  enforced: "bg-gray-100 text-ink-2",
  upcoming: "bg-accent-soft text-accent-strong",
  pending: "bg-amber-50 text-amber-800",
};

export function StatusBadge({ status }: { status: LawStatus }) {
  return <span className={`inline-block rounded px-2 py-0.5 text-xs font-semibold ${STATUS_STYLE[status]}`}>{STATUS_LABEL[status]}</span>;
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "brand" | "warn" | "danger" }) {
  const cls = {
    neutral: "bg-gray-100 text-ink-2",
    brand: "bg-brand-soft text-brand",
    warn: "bg-amber-50 text-amber-800",
    danger: "bg-red-50 text-red-700",
  }[tone];
  return <span className={`inline-block rounded px-2 py-0.5 text-xs font-semibold ${cls}`}>{children}</span>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-line bg-white p-5 ${className}`}>{children}</div>;
}

export function Notice({ children }: { children: ReactNode }) {
  return <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">{children}</p>;
}
