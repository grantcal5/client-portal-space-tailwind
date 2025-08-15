
import { NextRequest, NextResponse } from "next/server";
import { requireSession } from "../../../_lib/session";
import { getProjectsByEmail, getStatusReports } from "../../../_lib/clickup";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { email } = requireSession();
    const allowed = await getProjectsByEmail(email);
    if (!allowed.some(p => p.id === params.id)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    const url = new URL(req.url);
    const limit = Number(url.searchParams.get("limit") || 10);
    const data = await getStatusReports(params.id, limit);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
}
