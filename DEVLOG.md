# DEVLOG — AI Spend Audit

## Day 1 — 2026-05-09

**Hours worked:** 1

**What I did:**
Received the assignment and assessed the timeline — 5 days instead of 7 due to
semester exams. Initialized the Next.js 15 project with TypeScript, Tailwind, and
shadcn/ui. Set up the GitHub repo. Designed and wrote the core TypeScript types
that the entire app will be built on: AuditFormData, AuditResult, ToolRecommendation,
and the Supabase row shape.

**What I learned:**
Why types come before implementation — the types file is a contract between every
layer of the app. Separating AuditFormData (user input) from AuditResult (engine
output) means the audit engine can be a pure function, which makes it trivially
testable. Also learned why Next.js App Router is the right call here over plain
Vite — API routes keep secrets server-side and file-based routing gives us
/audit/[id] shareable URLs for free.

**Blockers / what I'm stuck on:**
Timeline is tight — 5 real working days with exams on May 11 and May 14.
Sent out user interview requests tonight. Need at least 3 replies by May 12.

**Plan for tomorrow:**
Build pricing-data.ts with verified numbers for all 8 tools.
Start the audit engine skeleton. Keep session to ~1 hour.