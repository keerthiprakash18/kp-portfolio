"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Cpu,
  FileText,
  Mic,
  Receipt,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";

type CategoryFilter = "All" | "Data & BI" | "AI Systems" | "Full-Stack";

interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categories: Exclude<CategoryFilter, "All">[];
  status: string;
  statusVariant: "badge-emerald" | "badge-sky" | "badge-indigo" | "badge-amber";
  icon: typeof Trophy;
  accent: string;
  summary: string;
  impact: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  githubUrl?: string;
  previewHeader: string;
  previewNote: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "fcarena",
    title: "FC Arena",
    subtitle: "Football Esports Tournament Platform",
    categories: ["Full-Stack"],
    status: "Live Production",
    statusVariant: "badge-emerald",
    icon: Trophy,
    accent: "#10b981",
    summary:
      "End-to-end tournament management platform replacing spreadsheet and WhatsApp coordination with automated Round-Robin & Knockout fixture generation, OTP auth, Match Center, and real-time standings.",
    impact: [
      "Supports SOLO, DUO, and TEAM tournament modes with automated bracket scheduling.",
      "Relational database constraints prevent duplicate match result submissions.",
      "Real players, real matches, and live production deployment at fcarena.in.",
    ],
    stack: ["TypeScript", "Next.js", "NestJS", "PostgreSQL", "Prisma", "Redis", "JWT"],
    metrics: [
      { label: "Active Users", value: "20+ Players" },
      { label: "Formats", value: "RR & Knockout" },
      { label: "Data Layer", value: "PostgreSQL" },
    ],
    liveUrl: "https://fcarena.in",
    githubUrl: "https://github.com/keerthiprakash18/FC-ARENA-",
    previewHeader: "fcarena.in",
    previewNote: "League standings · Match Center · Organizer admin",
  },
  {
    id: "matchmind",
    title: "MatchMind Hybrid",
    subtitle: "Hybrid AI Football Match Intelligence",
    categories: ["AI Systems", "Data & BI"],
    status: "Live · #BuildHybridAI",
    statusVariant: "badge-sky",
    icon: Cpu,
    accent: "#38bdf8",
    summary:
      "Football coaching analytics workspace powered by Firebase AI Logic hybrid inference — running Gemini Nano on compatible Chrome desktop devices with opt-in Gemini Cloud fallback and deterministic event signals.",
    impact: [
      "Verified real Hybrid → Cloud fallback via automated headless Chromium CI checks.",
      "50-event match notebook with deterministic coaching signals separate from generative AI.",
      "Inference provenance receipt, CSV formula-injection guard, and accessible Markdown briefs.",
    ],
    stack: ["JavaScript", "Firebase AI Logic", "Gemini Nano", "Gemini Cloud", "Chromium CI", "A11y Gates"],
    metrics: [
      { label: "AI Routing", value: "On-Device / Cloud" },
      { label: "Notebook", value: "50 Events" },
      { label: "Exports", value: "CSV & MD Brief" },
    ],
    liveUrl: "https://matchmind-hybrid.vercel.app",
    githubUrl: "https://github.com/keerthiprakash18/matchmind-hybrid",
    previewHeader: "matchmind-hybrid.vercel.app",
    previewNote: "Deterministic metrics + provenance-tracked AI reports",
  },
  {
    id: "smart-expense",
    title: "Smart Expense Tracker V3",
    subtitle: "Personal Finance & Receipt OCR Engine",
    categories: ["Full-Stack", "Data & BI"],
    status: "Deployed · PWA + Android",
    statusVariant: "badge-sky",
    icon: Receipt,
    accent: "#60a5fa",
    summary:
      "Production personal finance platform with automatic receipt OCR from camera, image, and scanned PDFs — extracting merchant, amount, tax, GSTIN, and UPI reference into structured budget analytics.",
    impact: [
      "Smart merchant memory, recurring rules, multi-account transfers, and credit-card utilization.",
      "Monthly cash-flow dashboards, category budgets, financial calendar, and CSV/JSON backup.",
      "Email verification, optional authenticator 2FA, installable PWA, and Capacitor Android build.",
    ],
    stack: ["Python", "Django REST", "React / Vite", "PostgreSQL", "OCR Pipeline", "Capacitor"],
    metrics: [
      { label: "OCR Fields", value: "GSTIN · UPI · Tax" },
      { label: "Security", value: "2FA & Vault" },
      { label: "Platforms", value: "Web · PWA · APK" },
    ],
    liveUrl: "https://smart-expense-tracker-v3.vercel.app",
    githubUrl: "https://github.com/keerthiprakash18/smart-expense-tracker-v3",
    previewHeader: "smart-expense-tracker-v3.vercel.app",
    previewNote: "Receipt OCR → PostgreSQL ledger → budget alerts",
  },
  {
    id: "fairflow",
    title: "FairFlow AI",
    subtitle: "Freelancer Trust & Payment OS",
    categories: ["AI Systems", "Full-Stack"],
    status: "PayPal AI Hackathon 2026",
    statusVariant: "badge-indigo",
    icon: ShieldCheck,
    accent: "#818cf8",
    summary:
      "Turns conversational project briefs into structured freelancer agreements with scope-creep checks powered by Google Gemini and PayPal Sandbox Orders v2 capture — zero external NPM dependencies.",
    impact: [
      "Bridges client-freelancer trust with structured milestones and clear no-escrow safeguards.",
      "Includes offline simulated demo mode (`npm run demo:offline`) plus real API provider mode.",
      "Backed by documented DESIGN.md tokens, accessibility checks, and automated quality gates.",
    ],
    stack: ["JavaScript", "Gemini API", "PayPal Orders v2", "Zero Dependencies", "REST API"],
    metrics: [
      { label: "Event", value: "PayPal Hackathon" },
      { label: "Runtime", value: "Zero NPM Deps" },
      { label: "Payment", value: "Orders v2 Sandbox" },
    ],
    githubUrl: "https://github.com/keerthiprakash18/fairflow-ai",
    previewHeader: "github.com/fairflow-ai",
    previewNote: "Brief → AI agreement → milestone approval → PayPal",
  },
  {
    id: "shopping-analysis",
    title: "Customer Shopping Behaviour Analysis",
    subtitle: "End-to-End Data Analytics Case Study",
    categories: ["Data & BI"],
    status: "Analytics Pipeline",
    statusVariant: "badge-amber",
    icon: BarChart3,
    accent: "#f59e0b",
    summary:
      "Complete analyst workflow transforming raw retail customer transaction data through Python cleaning and EDA, PostgreSQL/MySQL business querying, interactive Power BI dashboards, and executive reporting.",
    impact: [
      "Structured reproducible pipeline across raw ingestion, preprocessing, SQL KPIs, and BI visuals.",
      "Surfaces customer segmentation, spending patterns, and repeat-purchase drivers.",
      "Packaged into presentation-ready findings for non-technical business stakeholders.",
    ],
    stack: ["Python", "Pandas", "Matplotlib", "SQL", "PostgreSQL", "Power BI", "Jupyter"],
    metrics: [
      { label: "Stage 1", value: "Python EDA" },
      { label: "Stage 2", value: "SQL Queries" },
      { label: "Stage 3", value: "Power BI Report" },
    ],
    githubUrl: "https://github.com/keerthiprakash18/customer_shopping_behaviour_analysis",
    previewHeader: "customer_shopping_behaviour_analysis",
    previewNote: "Raw CSV → Python cleaning → SQL → Power BI",
  },
  {
    id: "ai-reporting",
    title: "Smart Daily Report Automation",
    subtitle: "Published IJFMR Research & Pipeline",
    categories: ["Data & BI", "AI Systems"],
    status: "IJFMR Published · ID 72819",
    statusVariant: "badge-indigo",
    icon: FileText,
    accent: "#a78bfa",
    summary:
      "Automated daily business reporting pipeline built with Python, Pandas, SQL aggregation, and NLP summarization — computing KPIs, flagging anomalies, and generating structured executive reports.",
    impact: [
      "Cut manual daily reporting turnaround time by over 70%.",
      "Automated 2–3 hours of repetitive data aggregation and commentary every day.",
      "Published in IJFMR Vol. 8, Issue 2 (Mar–Apr 2026), Paper ID: 72819.",
    ],
    stack: ["Python", "Pandas", "NumPy", "SQL", "NLP Summarization", "Automated Reporting"],
    metrics: [
      { label: "Turnaround", value: "70%+ Faster" },
      { label: "Daily Saved", value: "2–3 Hours" },
      { label: "Journal", value: "IJFMR Vol. 8" },
    ],
    previewHeader: "IJFMR · Vol. 8 Issue 2 · ID 72819",
    previewNote: "Automated ETL → KPI variance → NLP summary",
  },
];

const FILTERS: CategoryFilter[] = ["All", "Data & BI", "AI Systems", "Full-Stack"];

export default function ProjectsSection() {
  const [filter, setFilter] = useState<CategoryFilter>("All");
  const [activeTabs, setActiveTabs] = useState<Record<string, "overview" | "impact" | "stack">>({});

  const filtered =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(filter));

  return (
    <section id="projects" className="section">
      <div className="container">
        {/* Header + Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "1.5rem",
            marginBottom: "2.5rem",
          }}
        >
          <div>
            <div className="section-eyebrow">Selected Work</div>
            <h2 className="section-title">
              Projects &amp; <span className="text-accent-gradient">Case Studies</span>
            </h2>
            <p className="section-subtitle">
              Real products, analytics pipelines, and published research built directly from my
              GitHub repositories and live deployments.
            </p>
          </div>

          {/* Segmented Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            style={{
              display: "inline-flex",
              flexWrap: "wrap",
              gap: "0.25rem",
              padding: "4px",
              borderRadius: "999px",
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            {FILTERS.map((cat) => {
              const selected = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(cat)}
                  style={{
                    position: "relative",
                    padding: "0.42rem 0.9rem",
                    borderRadius: "999px",
                    border: "none",
                    background: "transparent",
                    color: selected ? "#06090f" : "var(--fg-secondary)",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "color 0.2s ease",
                  }}
                >
                  {selected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: "999px",
                        background: "#f8fafc",
                        zIndex: 0,
                      }}
                    />
                  )}
                  <span style={{ position: "relative", zIndex: 1 }}>{cat}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Responsive 2-Column Project Cards */}
        <motion.div
          layout
          className="projects-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "1.25rem",
          }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const Icon = project.icon;
              const tab = activeTabs[project.id] || "overview";

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.97, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="surface-card"
                  style={{
                    padding: "1.5rem",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "1.25rem",
                  }}
                >
                  <div>
                    {/* Top Row: Icon + Status */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "0.75rem",
                        marginBottom: "1rem",
                        flexWrap: "wrap",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                        <div
                          style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "10px",
                            background: `${project.accent}1a`,
                            border: `1px solid ${project.accent}38`,
                            color: project.accent,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={17} />
                        </div>
                        <span style={{ fontSize: "0.75rem", color: "var(--fg-muted)", fontWeight: 500 }}>
                          {project.subtitle}
                        </span>
                      </div>
                      <span className={`badge ${project.statusVariant}`}>{project.status}</span>
                    </div>

                    {/* Title */}
                    <h3
                      style={{
                        margin: "0 0 0.85rem",
                        fontSize: "1.3rem",
                        fontWeight: 700,
                        letterSpacing: "-0.025em",
                        color: "#ffffff",
                      }}
                    >
                      {project.title}
                    </h3>

                    {/* Compact Window Telemetry Preview */}
                    <div
                      style={{
                        borderRadius: "11px",
                        background: "rgba(5, 8, 14, 0.85)",
                        border: "1px solid var(--border-subtle)",
                        overflow: "hidden",
                        marginBottom: "1.1rem",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "0.45rem 0.75rem",
                          borderBottom: "1px solid var(--border-subtle)",
                          background: "rgba(255, 255, 255, 0.025)",
                          fontFamily: "var(--font-mono), monospace",
                          fontSize: "0.67rem",
                          color: "var(--fg-muted)",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#334155" }} />
                          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#334155" }} />
                          <span style={{ width: 7, height: 7, borderRadius: "50%", background: project.accent }} />
                        </div>
                        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {project.previewHeader}
                        </span>
                      </div>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                          gap: "0.5rem",
                          padding: "0.75rem",
                        }}
                      >
                        {project.metrics.map((m) => (
                          <div key={m.label} style={{ minWidth: 0 }}>
                            <div style={{ fontSize: "0.64rem", color: "var(--fg-muted)", marginBottom: "0.15rem" }}>
                              {m.label}
                            </div>
                            <div
                              className="tabular-nums"
                              style={{
                                fontFamily: "var(--font-mono), monospace",
                                fontSize: "0.74rem",
                                fontWeight: 600,
                                color: "#e2e8f0",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Inner Tab Switcher */}
                    <div
                      style={{
                        display: "inline-flex",
                        gap: "0.2rem",
                        padding: "3px",
                        borderRadius: "8px",
                        background: "rgba(255, 255, 255, 0.035)",
                        border: "1px solid var(--border-subtle)",
                        marginBottom: "0.9rem",
                      }}
                    >
                      {(["overview", "impact", "stack"] as const).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setActiveTabs((prev) => ({ ...prev, [project.id]: t }))}
                          style={{
                            padding: "0.28rem 0.7rem",
                            borderRadius: "6px",
                            border: "none",
                            fontSize: "0.72rem",
                            fontWeight: 600,
                            textTransform: "capitalize",
                            cursor: "pointer",
                            background: tab === t ? "rgba(56, 189, 248, 0.16)" : "transparent",
                            color: tab === t ? "#7dd3fc" : "var(--fg-muted)",
                            transition: "all 0.15s ease",
                          }}
                        >
                          {t}
                        </button>
                      ))}
                    </div>

                    {/* Tab Body */}
                    <div style={{ minHeight: "86px" }}>
                      {tab === "overview" && (
                        <p style={{ margin: 0, fontSize: "0.87rem", color: "var(--fg-secondary)", lineHeight: 1.68 }}>
                          {project.summary}
                        </p>
                      )}
                      {tab === "impact" && (
                        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                          {project.impact.map((bullet, i) => (
                            <li key={i} style={{ display: "flex", gap: "0.5rem", fontSize: "0.83rem", color: "#cbd5e1", lineHeight: 1.55 }}>
                              <CheckCircle2 size={14} style={{ color: project.accent, flexShrink: 0, marginTop: "3px" }} />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {tab === "stack" && (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              style={{
                                padding: "0.25rem 0.6rem",
                                borderRadius: "6px",
                                background: "rgba(255,255,255,0.04)",
                                border: "1px solid var(--border-subtle)",
                                color: "#e2e8f0",
                                fontFamily: "var(--font-mono), monospace",
                                fontSize: "0.72rem",
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "0.75rem",
                      paddingTop: "1rem",
                      borderTop: "1px solid var(--border-subtle)",
                      flexWrap: "wrap",
                    }}
                  >
                    <div style={{ display: "flex", gap: "0.55rem", flexWrap: "wrap" }}>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary"
                          style={{ padding: "0.45rem 0.95rem", fontSize: "0.78rem" }}
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary"
                          style={{ padding: "0.45rem 0.95rem", fontSize: "0.78rem" }}
                        >
                          <GithubIcon size={13} />
                          <span>Source Code</span>
                        </a>
                      )}
                      {!project.liveUrl && !project.githubUrl && (
                        <a
                          href="#experience"
                          className="btn-secondary"
                          style={{ padding: "0.45rem 0.95rem", fontSize: "0.78rem" }}
                        >
                          <FileText size={13} />
                          <span>Citation Details</span>
                        </a>
                      )}
                    </div>
                    <span style={{ fontSize: "0.71rem", color: "var(--fg-muted)" }}>{project.previewNote}</span>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Compact Additional Build Strip: LUCIFER Assistant */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4 }}
          className="surface-card"
          style={{
            marginTop: "1.25rem",
            padding: "1.2rem 1.5rem",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", minWidth: 0 }}>
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "10px",
                background: "rgba(56, 189, 248, 0.1)",
                border: "1px solid rgba(56, 189, 248, 0.22)",
                color: "#38bdf8",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Bot size={18} />
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                <span style={{ fontSize: "0.92rem", fontWeight: 700, color: "#f8fafc" }}>
                  LUCIFER Assistant
                </span>
                <span className="badge badge-neutral" style={{ fontSize: "0.66rem" }}>
                  <Mic size={10} /> Personal AI Workspace
                </span>
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--fg-secondary)", marginTop: "0.15rem" }}>
                Native Windows voice tray &amp; web dashboard for local reminders, CSV/PDF reports, scoped laptop actions, and configurable Gemini/Ollama routing.
              </div>
            </div>
          </div>

          <a
            href="https://github.com/keerthiprakash18/LUCIFER-ASSISTANT"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ padding: "0.45rem 0.95rem", fontSize: "0.78rem" }}
          >
            <GithubIcon size={13} />
            <span>View Repo</span>
          </a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
