
import axios from "axios";
import { cacheGet, cacheSet } from "./cache";

const client = axios.create({
  baseURL: "https://api.clickup.com/api/v2",
  headers: { Authorization: process.env.CLICKUP_API_TOKEN! }
});

export async function getProjectsByEmail(email: string) {
  const spaceId = process.env.CLICKUP_PROJECTS_SPACE_ID!;
  const CF_NAME = "Client Emails";
  const cacheKey = `me-projects:${spaceId}:${email.toLowerCase()}`;

  const cached = await cacheGet(cacheKey);
  if (cached) return cached;

  const listsRes = await client.get(`/space/${spaceId}/list`);
  const lists = listsRes.data?.lists || [];
  const projects: Array<{ id: string; name: string; status?: string }> = [];

  for (const list of lists) {
    const { data } = await client.get(`/list/${list.id}/task`, {
      params: { subtasks: false, include_closed: true, page: 0 }
    });
    const tasks = data?.tasks || [];
    for (const t of tasks) {
      const cf = (t.custom_fields || []).find((c: any) => c.name === CF_NAME);
      const value = (cf?.value || "").toString().toLowerCase();
      const emails = value.split(/[,;\s]+/).filter(Boolean);
      if (emails.includes(email.toLowerCase())) {
        projects.push({ id: t.id, name: t.name, status: t.status?.status });
      }
    }
  }

  await cacheSet(cacheKey, projects, 60);
  return projects;
}

export async function getProjectDetail(projectId: string) {
  const key = `project:${projectId}`;
  const cached = await cacheGet(key);
  if (cached) return cached;
  const { data } = await client.get(`/task/${projectId}`);
  await cacheSet(key, data, 60);
  return data;
}

export async function getMilestones(projectId: string) {
  const key = `milestones:${projectId}`;
  const cached = await cacheGet(key);
  if (cached) return cached;
  const { data } = await client.get(`/task/${projectId}`);
  const subtasks = data.subtasks || [];
  const m = subtasks.filter((s: any) => s.milestone || (s.tags || []).some((t: any) => t.name === "milestone"));
  await cacheSet(key, m, 60);
  return m;
}

export async function getStatusReports(projectId: string, limit = 10) {
  const key = `status:${projectId}:${limit}`;
  const cached = await cacheGet(key);
  if (cached) return cached;
  const { data } = await client.get(`/task/${projectId}`);
  const subtasks = data.subtasks || [];
  const reports = subtasks
    .filter((s: any) => (s.tags || []).some((t: any) => t.name === "status-report"))
    .sort((a: any, b: any) => (Number(b.date_created || 0) - Number(a.date_created || 0)))
    .slice(0, limit);
  await cacheSet(key, reports, 60);
  return reports;
}

export async function addFeedback(projectId: string, message: string) {
  return client.post(`/task/${projectId}/comment`, { comment_text: message, notify_all: false });
}
