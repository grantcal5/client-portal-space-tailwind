
import { NextResponse } from "next/server";
import { requireSession } from "../../_lib/session";
import { getProjectsByEmail } from "../../_lib/clickup";

export async function GET() {
  try {
    const { email } = requireSession();
    const projects = await getProjectsByEmail(email);
    return NextResponse.json({ projects });
  } catch {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
}
