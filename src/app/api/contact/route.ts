import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { validateInquiry, type Inquiry } from "@/lib/inquiry";

/**
 * 상담 신청 접수.
 * 데모 구현: 프로젝트 루트의 .data/inquiries.jsonl 에 한 줄씩 저장한다.
 * 운영 배포 시 DB·CRM·메일 발송으로 교체하세요.
 */
export async function POST(request: Request) {
  let body: Partial<Inquiry>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "잘못된 요청입니다." }, { status: 400 });
  }

  const errors = validateInquiry(body);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  const record = {
    id: crypto.randomUUID(),
    receivedAt: new Date().toISOString(),
    company: body.company!.trim(),
    name: body.name!.trim(),
    email: body.email!.trim(),
    phone: body.phone?.trim() ?? "",
    headcount: body.headcount,
    segment: body.segment,
    message: body.message?.trim() ?? "",
  };

  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, "inquiries.jsonl"), JSON.stringify(record) + "\n", "utf8");

  return Response.json({ ok: true, id: record.id });
}
