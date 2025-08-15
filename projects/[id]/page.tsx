
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

async function getProject(id: string) {
  const [detail, milestones, reports] = await Promise.all([
    fetch(`${process.env.APP_BASE_URL || ""}/api/projects/${id}`, { cache: "no-store" }).then(r=>r.json()),
    fetch(`${process.env.APP_BASE_URL || ""}/api/projects/${id}/milestones`, { cache: "no-store" }).then(r=>r.json()),
    fetch(`${process.env.APP_BASE_URL || ""}/api/projects/${id}/status-reports?limit=8`, { cache: "no-store" }).then(r=>r.json()),
  ]);
  return { detail, milestones, reports };
}

export default async function ProjectDetail({ params }: { params: { id: string } }) {
  const { id } = params;
  const { detail, milestones, reports } = await getProject(id);

  return (
    <main className="space-y-4">
      <a href="/projects" className="text-sm text-slate-600 hover:underline">← Back</a>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{detail.name}</h1>
        <Badge className="badge-muted">{detail.status?.status || "Unknown"}</Badge>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="milestones">Milestones</TabsTrigger>
          <TabsTrigger value="status">Status (Weekly)</TabsTrigger>
          <TabsTrigger value="feedback">Feedback</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card>
            <CardHeader><CardTitle>Project Overview</CardTitle></CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              <div><div className="text-xs text-slate-500">Status</div><div>{detail.status?.status || "—"}</div></div>
              <div><div className="text-xs text-slate-500">Due Date</div><div>{detail.due_date ? new Date(Number(detail.due_date)).toDateString() : "—"}</div></div>
              <div><div className="text-xs text-slate-500">Last Updated</div><div>{detail.date_updated ? new Date(Number(detail.date_updated)).toLocaleString() : "—"}</div></div>
              <div><div className="text-xs text-slate-500">Owner</div><div>{detail?.assignees?.[0]?.username || "—"}</div></div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="milestones">
          <Card>
            <CardHeader><CardTitle>Milestones</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {(milestones || []).map((m: any) => {
                const pct = m?.percent_complete ?? (m?.status?.status?.toLowerCase() === "closed" ? 100 : 0);
                return (
                  <div key={m.id} className="rounded-md border p-3">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="font-medium">{m.name}</div>
                      <Badge className="badge-muted">{m.status?.status || "Open"}</Badge>
                    </div>
                    <Progress value={pct} />
                  </div>
                );
              })}
              {!milestones?.length && <div className="text-sm text-slate-600">No milestones yet.</div>}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="status">
          <Card>
            <CardHeader><CardTitle>Weekly Status</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {(reports || []).map((r: any) => (
                <div key={r.id} className="rounded-md border p-3">
                  <div className="mb-1 font-medium">{r.name}</div>
                  <div className="text-xs text-slate-500">
                    {r.date_created ? new Date(Number(r.date_created)).toDateString() : ""}
                  </div>
                </div>
              ))}
              {!reports?.length && <div className="text-sm text-slate-600">No status reports yet.</div>}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="feedback">
          <Card>
            <CardHeader><CardTitle>Send Feedback</CardTitle></CardHeader>
            <CardContent>
              <form action={`/api/projects/${id}/feedback`} method="post" className="space-y-3">
                <Textarea name="message" required placeholder="Share your feedback or questions…" />
                <Button type="submit">Submit</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  );
}
