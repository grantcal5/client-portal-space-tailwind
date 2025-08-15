
import { NextRequest, NextResponse } from "next/server";
import { requireSession } from "../../_lib/session";
import { getProjectDetail, getProjectsByEmail } from "../../_lib/clickup";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { email } = requireSession();
    const allowed = await getProjectsByEmail(email);
    if (!allowed.some(p => p.id === params.id)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    const detail = await getProjectDetail(params.id);
    return NextResponse.json(detail);
  } catch {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
}
