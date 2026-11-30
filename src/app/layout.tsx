import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: `${SITE.firmName} 인사노무 상시자문`,
    template: `%s | ${SITE.firmName} 인사노무자문`,
  },
  description: "2026~2027 노동법 변화 대응 인사노무 상시자문 — 리스크 자가진단, 자문료 견적, 맞춤 제안서",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
