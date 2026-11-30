import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui";
import { DiagnosisTool } from "./DiagnosisTool";

export const metadata: Metadata = { title: "리스크 자가진단" };

export default function DiagnosisPage() {
  return (
    <>
      <PageHeader
        eyebrow="3. 귀사 리스크 진단 포인트"
        title="인사노무 리스크 자가진단"
        desc="사업장 유형을 고르고 공통·유형별 문항에 답하면 리스크 수준과 필요한 자문 패키지를 바로 알려드립니다."
      />
      <Section>
        <DiagnosisTool />
      </Section>
    </>
  );
}
