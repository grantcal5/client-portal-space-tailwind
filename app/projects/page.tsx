
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

async function getProjects() {
  const res = await fetch(`${process.env.APP_BASE_URL || ""}/api/me/projects`, { cache: "no-store" });
  if (!res.ok) throw new Error("Unauthorized");
  return res.json();
}

function HealthBadge({ status }: { status?: string }) {
  const key = (status || "").toLowerCase();
  const cls = key==="green" ? "badge-green" : key==="amber" ? "badge-amber" : key==="red" ? "badge-red" : "badge-muted";
  return <span className={`badge ${cls}`}>{status || "Unknown"}</span>;
}

export default async function ProjectsPage() {
  const data = await getProjects();
  const projects = data.projects || [];

  if (!projects.length) {
    return (
      <main className="space-y-4">
        <h1 className="text-2xl font-semibold">Your Projects</h1>
        <Card><CardContent className="py-6 text-slate-600">No projects yet. If you believe this is an error, contact your PM.</CardContent></Card>
      </main>
    );
  }

  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">Your Projects</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p: any) => (
          <a key={p.id} href={`/projects/${p.id}`} className="group">
            <Card className="transition-shadow group-hover:shadow">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="truncate">{p.name}</span>
                  <HealthBadge status={p.status} />
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-600">
                <div className="flex items-center justify-between">
                  <span>Open</span><span>→</span>
                </div>
              </CardContent>
            </Card>
          </a>
        ))}
      </div>
    </main>
  );
}
