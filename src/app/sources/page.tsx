import type { Metadata } from "next";
import { SOURCES } from "@/data/sources";
import { SITE } from "@/data/site";
import { Notice, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "근거 자료" };

export default function SourcesPage() {
  return (
    <>
      <PageHeader eyebrow="부록" title="근거 자료" desc={`${SITE.baseDate} 기준으로 수집한 공개 자료입니다.`} />
      <Section>
        <ol className="list-inside list-decimal space-y-2 text-sm">
          {SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-brand underline-offset-2 hover:underline">
                {s.title}
              </a>
            </li>
          ))}
        </ol>
        <div className="mt-6">
          <Notice>언론·법무법인 자료를 바탕으로 했습니다. 실무 적용 전 법제처 공포문과 고용노동부 공식 안내로 시행일·시행령을 확인하세요.</Notice>
        </div>
      </Section>
    </>
  );
}
