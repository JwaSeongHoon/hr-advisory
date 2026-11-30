import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <p className="text-5xl font-bold text-brand">404</p>
      <p className="mt-4 text-ink-2">요청하신 페이지를 찾을 수 없습니다.</p>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-brand px-5 py-2.5 font-semibold text-white">홈으로</Link>
    </div>
  );
}
