
import { NextRequest, NextResponse } from "next/server";
import { requireSession } from "../../../_lib/session";
import { addFeedback, getProjectsByEmail } from "../../../_lib/clickup";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { email } = requireSession();
    const allowed = await getProjectsByEmail(email);
    if (!allowed.some(p => p.id === params.id)) return NextResponse.json({ error: "forbidden" }, { status: 403 });

    let message = "";
    const ct = req.headers.get("content-type") || "";
    if (ct.includes("application/json")) {
      const body = await req.json();
      message = body.message || "";
    } else if (ct.includes("application/x-www-form-urlencoded")) {
      const form = await req.formData();
      message = String(form.get("message") || "");
    } else {
      message = await req.text();
    }
    if (!message.trim()) return NextResponse.json({ error: "message required" }, { status: 400 });

    await addFeedback(params.id, message.trim());
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
}
