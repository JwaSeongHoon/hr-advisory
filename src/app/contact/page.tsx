import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { PageHeader, Section } from "@/components/ui";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { title: "상담 신청" };

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="상담 신청"
        title="전담 노무사와 무료 상담"
        desc={`12개월 계약 시 착수 진단을 무상으로 제공합니다. 전화 ${SITE.phone} · 이메일 ${SITE.email}`}
      />
      <Section>
        <div className="max-w-3xl">
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
