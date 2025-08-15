
"use client";
import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle"|"sent"|"error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/magic-link", { method: "POST", body: JSON.stringify({ email }) });
    setStatus(res.ok ? "sent" : "error");
  };

  return (
    <main className="mx-auto max-w-md">
      <Card>
        <CardHeader><CardTitle>Sign in</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-3">
            <Input type="email" required value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@company.com" />
            <Button type="submit">Send magic link</Button>
          </form>
          {status==="sent" && <p className="mt-3 text-sm text-slate-600">Check your email. (In dev, see server console.)</p>}
          {status==="error" && <p className="mt-3 text-sm text-red-700">Something went wrong. Try again.</p>}
        </CardContent>
      </Card>
    </main>
  );
}
