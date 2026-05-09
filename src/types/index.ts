// src/types/index.ts
// Core data models for the AI Spend Audit tool.
// Every other file imports from here — never the other way around.

// ─── Tool & Form Types ────────────────────────────────────────

export type ToolId =
  | "cursor"
  | "github-copilot"
  | "claude"
  | "chatgpt"
  | "anthropic-api"
  | "openai-api"
  | "gemini"
  | "windsurf";

export type UseCase =
  | "coding"
  | "writing"
  | "research"
  | "data"
  | "mixed";

export interface ToolEntry {
  id: string;           // random UUID — used as React key
  toolId: ToolId;
  plan: string;         // e.g. "pro", "business", "team"
  monthlySpend: number; // what they actually pay, in USD
  seats: number;        // number of users on this tool
}

export interface AuditFormData {
  tools: ToolEntry[];
  teamSize: number;
  useCase: UseCase;
}

// ─── Audit Engine Output ──────────────────────────────────────

export type RecommendationType =
  | "downgrade"       // same tool, cheaper plan
  | "switch"          // different tool entirely
  | "optimize-seats"  // reduce seat count
  | "already-optimal"; // nothing to change

export interface ToolRecommendation {
  toolEntry: ToolEntry;
  type: RecommendationType;
  currentMonthlySpend: number;
  recommendedMonthlySpend: number;
  monthlySavings: number;
  annualSavings: number;
  action: string;           // e.g. "Downgrade to Cursor Pro"
  reason: string;           // 1-2 sentences, finance-literate
  alternativeTool?: string; // only set when type === "switch"
}

export interface AuditResult {
  id: string;                          // UUID → becomes /audit/[id]
  formData: AuditFormData;
  recommendations: ToolRecommendation[];
  totalMonthlySpend: number;
  totalRecommendedSpend: number;
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  aiSummary?: string;                  // undefined if API fails
  createdAt: string;                   // ISO date string
}

// ─── Lead Capture ─────────────────────────────────────────────

export interface LeadData {
  email: string;
  company?: string;
  role?: string;
  auditId: string;
}

// ─── Supabase Row ─────────────────────────────────────────────

export interface AuditRow {
  id: string;
  form_data: AuditFormData;
  recommendations: ToolRecommendation[];
  total_monthly_savings: number;
  total_annual_savings: number;
  ai_summary: string | null;
  email: string | null;
  company: string | null;
  created_at: string;
}