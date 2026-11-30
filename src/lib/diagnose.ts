import { QUESTIONS, riskLevel } from "@/data/diagnosis";
import type { DiagnosisQuestion, PackageId, Segment } from "@/data/types";

export function questionsFor(segment: Segment): DiagnosisQuestion[] {
  return QUESTIONS.filter((q) => q.segments.length === 0 || q.segments.includes(segment));
}

export function diagnose(segment: Segment, answers: Record<string, "yes" | "no">) {
  const qs = questionsFor(segment);
  const answered = qs.filter((q) => answers[q.id]);
  const flagged = qs.filter((q) => answers[q.id] === q.riskIf);
  const max = qs.reduce((s, q) => s + q.weight, 0);
  const score = flagged.reduce((s, q) => s + q.weight, 0);

  const pkgScore = new Map<PackageId, number>();
  flagged.forEach((q) => q.packages.forEach((p) => pkgScore.set(p, (pkgScore.get(p) ?? 0) + q.weight)));
  const recommended = [...pkgScore.entries()].sort((a, b) => b[1] - a[1]).map(([id]) => id);

  return {
    questions: qs,
    answeredCount: answered.length,
    complete: answered.length === qs.length,
    flagged,
    score,
    max,
    level: riskLevel(max ? score / max : 0),
    recommended,
  };
}
