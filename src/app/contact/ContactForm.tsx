"use client";

import { useState } from "react";
import { SEGMENTS, SEGMENT_IDS } from "@/data/site";
import { validateInquiry, type Inquiry, type InquiryErrors } from "@/lib/inquiry";
import { useProfile } from "@/lib/profile";

type State = { kind: "idle" } | { kind: "sending" } | { kind: "done"; id: string } | { kind: "error"; message: string };

export function ContactForm() {
  const profile = useProfile();
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data: Partial<Inquiry> = {
      company: String(fd.get("company") ?? ""),
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      headcount: Number(fd.get("headcount")),
      segment: fd.get("segment") as Inquiry["segment"],
      message: String(fd.get("message") ?? ""),
      agree: fd.get("agree") === "on",
    };
    const v = validateInquiry(data);
    setErrors(v);
    if (Object.keys(v).length) return;

    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        setState({ kind: "error", message: json.error ?? "입력 내용을 확인하세요." });
        return;
      }
      setState({ kind: "done", id: json.id });
    } catch {
      setState({ kind: "error", message: "전송에 실패했습니다. 잠시 후 다시 시도하세요." });
    }
  }

  if (state.kind === "done") {
    return (
      <div className="rounded-xl border border-teal-200 bg-accent-soft p-8 text-center">
        <p className="text-xl font-bold text-accent-strong">상담 신청이 접수되었습니다.</p>
        <p className="mt-2 text-sm text-ink-2">담당 노무사가 영업일 기준 1일 이내 연락드립니다. (접수번호 {state.id.slice(0, 8)})</p>
      </div>
    );
  }

  const field = "mt-1 w-full rounded-md border border-line px-3 py-2 outline-none focus:border-brand";
  const err = (k: keyof Inquiry) => errors[k] && <p className="mt-1 text-xs text-red-700">{errors[k]}</p>;

  return (
    // key: 저장된 프로필이 로드되면 기본값을 다시 채운다
    <form key={`${profile.companyName}-${profile.headcount}-${profile.segment}`} onSubmit={onSubmit} noValidate className="grid gap-4 md:grid-cols-2">
      <label>
        <span className="text-sm font-semibold">회사명 *</span>
        <input name="company" defaultValue={profile.companyName} className={field} />
        {err("company")}
      </label>
      <label>
        <span className="text-sm font-semibold">담당자명 *</span>
        <input name="name" className={field} />
        {err("name")}
      </label>
      <label>
        <span className="text-sm font-semibold">이메일 *</span>
        <input name="email" type="email" className={field} />
        {err("email")}
      </label>
      <label>
        <span className="text-sm font-semibold">연락처</span>
        <input name="phone" type="tel" className={field} placeholder="010-0000-0000" />
        {err("phone")}
      </label>
      <label>
        <span className="text-sm font-semibold">상시 근로자 수 *</span>
        <input name="headcount" type="number" min={1} defaultValue={profile.headcount} className={field} />
        {err("headcount")}
      </label>
      <label>
        <span className="text-sm font-semibold">사업장 유형 *</span>
        <select name="segment" defaultValue={profile.segment} className={field}>
          {SEGMENT_IDS.map((s) => <option key={s} value={s}>{SEGMENTS[s].label}</option>)}
        </select>
        {err("segment")}
      </label>
      <label className="md:col-span-2">
        <span className="text-sm font-semibold">문의 내용</span>
        <textarea name="message" rows={5} className={field} placeholder="예: 하청 노조로부터 교섭 요구서를 받았습니다." />
        {err("message")}
      </label>
      <label className="flex items-start gap-2 text-sm md:col-span-2">
        <input type="checkbox" name="agree" className="mt-1 accent-brand" />
        <span>상담을 위한 개인정보(회사명, 담당자명, 이메일, 연락처) 수집·이용에 동의합니다. 수집 정보는 상담 목적으로만 이용됩니다.</span>
      </label>
      {err("agree")}
      {state.kind === "error" && <p className="text-sm text-red-700 md:col-span-2">{state.message}</p>}
      <div className="md:col-span-2">
        <button type="submit" disabled={state.kind === "sending"} className="rounded-lg bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-strong disabled:opacity-60">
          {state.kind === "sending" ? "전송 중…" : "상담 신청하기"}
        </button>
      </div>
    </form>
  );
}
