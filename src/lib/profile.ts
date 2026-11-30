"use client";

import { useSyncExternalStore } from "react";
import type { PackageId, Segment } from "@/data/types";

/**
 * 고객 프로필 — 리스크 자가진단 · 자문료 견적 · 맞춤 제안서가 공유하는 상태.
 * 브라우저 localStorage 에만 저장된다 (서버로 전송하지 않음).
 */
export interface Profile {
  companyName: string;
  firmName: string;
  headcount: number;
  segment: Segment;
  packages: PackageId[];
  annualContract: boolean;
  /** 진단 문항 id → 답변 */
  answers: Record<string, "yes" | "no">;
}

export const DEFAULT_PROFILE: Profile = {
  companyName: "",
  firmName: "",
  headcount: 50,
  segment: "mid",
  packages: ["B"],
  annualContract: true,
  answers: {},
};

const KEY = "hr-advisory:profile:v1";
const listeners = new Set<() => void>();

let cachedRaw: string | null | undefined;
let cachedValue: Profile = DEFAULT_PROFILE;

function read(): Profile {
  const raw = window.localStorage.getItem(KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedValue = raw ? { ...DEFAULT_PROFILE, ...(JSON.parse(raw) as Partial<Profile>) } : DEFAULT_PROFILE;
    } catch {
      cachedValue = DEFAULT_PROFILE;
    }
  }
  return cachedValue;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function updateProfile(patch: Partial<Profile> | ((p: Profile) => Partial<Profile>)) {
  const current = read();
  const next = { ...current, ...(typeof patch === "function" ? patch(current) : patch) };
  window.localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}

export function resetProfile() {
  window.localStorage.removeItem(KEY);
  listeners.forEach((l) => l());
}

export function useProfile(): Profile {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_PROFILE);
}
