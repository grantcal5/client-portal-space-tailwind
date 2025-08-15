
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export function requireSession() {
  const token = cookies().get("session")?.value;
  if (!token) throw new Error("unauthorized");
  const payload = jwt.verify(token, process.env.JWT_SECRET!) as any;
  return payload;
}
