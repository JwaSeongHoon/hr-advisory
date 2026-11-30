import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui";
import { ProposalBuilder } from "./ProposalBuilder";

export const metadata: Metadata = { title: "맞춤 제안서" };

export default function ProposalPage() {
  return (
    <>
      <PageHeader
        eyebrow="제안서 생성"
        title="맞춤 인사노무자문 제안서"
        desc="고객사 정보를 입력하면 유형별 법령, 자가진단 결과, 선택 패키지, 견적이 반영된 제안서가 만들어집니다. 'PDF로 저장'으로 내보내세요."
      />
      <Section>
        <ProposalBuilder />
      </Section>
    </>
  );
}
