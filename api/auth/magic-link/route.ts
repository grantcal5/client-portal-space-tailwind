
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { sendEmail } from "../../_lib/email";
import { rateLimit } from "../../_lib/rateLimit";

export async function POST(req: NextRequest) {
  const { email } = await req.json();
  const ip = req.headers.get("x-forwarded-for") || "0.0.0.0";
  const rl = await rateLimit({ ip, email }, 5, 600);
  if (!rl.allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const token = jwt.sign({ email }, process.env.JWT_SECRET!, { expiresIn: "10m" });
  const link = `${process.env.APP_BASE_URL}/api/auth/callback?token=${token}`;
  await sendEmail({ to: email, subject: "Your login link", html: `<a href="${link}">Sign in</a>` });
  return NextResponse.json({ ok: true });
}
