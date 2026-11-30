import Link from "next/link";
import { SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-gray-50 print:hidden">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 text-sm text-ink-3 md:grid-cols-3">
        <div>
          <p className="font-semibold text-ink">{SITE.firmName}</p>
          <p className="mt-1">{SITE.phone} · {SITE.email}</p>
        </div>
        <div className="md:col-span-2">
          <p>
            본 사이트의 법령 정보는 {SITE.baseDate} 기준 공개 자료를 바탕으로 하며, 시행령·고시 확정에 따라 달라질 수 있습니다.
            실무 적용 전 법제처·고용노동부 공식 자료를 확인하시기 바랍니다.
          </p>
          <p className="mt-2">
            <Link href="/sources" className="underline underline-offset-2 hover:text-brand">근거 자료 보기</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
