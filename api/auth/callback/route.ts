
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const token = url.searchParams.get("token") || "";
  try {
    jwt.verify(token, process.env.JWT_SECRET!);
    const res = NextResponse.redirect(new URL("/projects", req.url));
    res.cookies.set("session", token, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 60 * 60 });
    return res;
  } catch {
    return NextResponse.redirect(new URL("/login?error=expired", req.url));
  }
}
