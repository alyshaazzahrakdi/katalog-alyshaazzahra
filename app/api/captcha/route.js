import { NextResponse } from "next/server";
import { buatCaptchaAngka } from "@/lib/captcha";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(buatCaptchaAngka(), {
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
