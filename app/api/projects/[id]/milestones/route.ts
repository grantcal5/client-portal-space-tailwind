
import { NextResponse } from "next/server";
import { requireSession } from "../../../_lib/session";
import { getMilestones, getProjectsByEmail } from "../../../_lib/clickup";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    const { email } = requireSession();
    const allowed = await getProjectsByEmail(email);
    if (!allowed.some(p => p.id === params.id)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    const data = await getMilestones(params.id);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
}
