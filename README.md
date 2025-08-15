
# Client Portal — Projects Space + Tailwind UI

Polished Tailwind UI for the ClickUp-powered client portal. Clients see **project tasks** in your **Projects Space** if their email appears in the `Client Emails` custom field.

## ClickUp Hierarchy
- Projects **Space**
- Client Lists (organizational only)
- **Project Tasks** (root in any list)
  - **Subtasks**: Milestones (milestone flag or `milestone` tag)
    - **Nested subtasks**: Deliverables

## Env
```
CLICKUP_API_TOKEN=cu_pat_xxx
CLICKUP_PROJECTS_SPACE_ID=12345678
JWT_SECRET=...
APP_BASE_URL=http://localhost:3000
EMAIL_FROM=no-reply@your-domain.com

# Optional
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
RESEND_API_KEY=
RESEND_DOMAIN=
```

## Local
```bash
cp .env.example .env.local
npm i
npm run dev
```

## Deploy (Vercel)
- Import repo, set env vars (see above), deploy
- Set APP_BASE_URL to your Preview / Production URL respectively
- Add Upstash/Resend later without code changes

## UI
- Tailwind-based components (button, card, tabs, etc.)
- Pages: /login, /projects, /projects/[id] (Overview, Milestones, Weekly Status, Feedback)
