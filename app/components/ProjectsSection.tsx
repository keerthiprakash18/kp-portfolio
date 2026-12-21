"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  FileSpreadsheet,
  FileText,
  Mic,
  Receipt,
  ShieldCheck,
  Sparkles,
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
  statusVariant: "badge-emerald" | "badge-teal" | "badge-amber" | "badge-slate";
  icon: typeof Trophy;
  summary: string;
  impact: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  githubUrl?: string;
  previewHeader: string;
  previewImage?: string;
  customVisual?: "fairflow" | "shopping" | "reporting";
}

const PROJECTS: ProjectItem[] = [
  {
    id: "fcarena",
    title: "FC Arena",
    subtitle: "Football Esports Tournament Platform",
    categories: ["Full-Stack"],
    status: "Live · 200+ Players",
    statusVariant: "badge-emerald",
    icon: Trophy,
    summary:
      "End-to-end tournament management platform replacing spreadsheet and WhatsApp coordination with automated Round-Robin & Knockout brackets, OTP auth, Match Center, and real-time standings.",
    impact: [
      "Serving 200+ competitive players across SOLO, DUO, and TEAM tournament modes.",
      "Relational constraints prevent duplicate match result submissions.",
      "Live production deployment at fcarena.in with automated scheduling.",
    ],
    stack: ["TypeScript", "Next.js", "NestJS", "PostgreSQL", "Prisma", "Redis", "JWT"],
    metrics: [
      { label: "Players", value: "200+ Users" },
      { label: "Formats", value: "RR & KO" },
      { label: "Database", value: "PostgreSQL" },
    ],
    liveUrl: "https://fcarena.in",
    githubUrl: "https://github.com/keerthiprakash18/FC-ARENA-",
    previewHeader: "fcarena.in",
    previewImage: "/projects/fcarena.jpg",
  },
  {
    id: "matchmind",
    title: "MatchMind Hybrid",
    subtitle: "Hybrid AI Football Match Intelligence",
    categories: ["AI Systems", "Data & BI"],
    status: "Live · #BuildHybridAI",
    statusVariant: "badge-teal",
    icon: Cpu,
    summary:
      "Football coaching analytics workspace powered by Firebase AI Logic hybrid inference — running Gemini Nano on compatible Chrome desktop devices with opt-in Gemini Cloud fallback and deterministic event signals.",
    impact: [
      "Verified real Hybrid → Cloud fallback via automated headless Chromium CI checks.",
      "50-event match notebook with deterministic signals kept separate from generative AI.",
      "Inference provenance receipt, CSV formula-injection guard, and accessible Markdown briefs.",
    ],
    stack: ["JavaScript", "Firebase AI Logic", "Gemini Nano", "Gemini Cloud", "Chromium CI", "A11y Gates"],
    metrics: [
      { label: "Routing", value: "Local / Cloud" },
      { label: "Notebook", value: "50 Events" },
      { label: "Exports", value: "CSV & MD" },
    ],
    liveUrl: "https://matchmind-hybrid.vercel.app",
    githubUrl: "https://github.com/keerthiprakash18/matchmind-hybrid",
    previewHeader: "matchmind-hybrid.vercel.app",
    previewImage: "/projects/matchmind.jpg",
  },
  {
    id: "smart-expense",
    title: "Smart Expense Tracker V3",
    subtitle: "Personal Finance & Receipt OCR Engine",
    categories: ["Full-Stack", "Data & BI"],
    status: "Deployed · PWA + Android",
    statusVariant: "badge-teal",
    icon: Receipt,
    summary:
      "Production personal finance platform with automatic receipt OCR from camera, image, and scanned PDFs — extracting merchant, amount, tax, GSTIN, and UPI reference into structured budget analytics.",
    impact: [
      "Smart merchant memory, recurring rules, multi-account transfers, and card utilization.",
      "Monthly cash-flow dashboards, category budgets, financial calendar, and CSV/JSON backup.",
      "Email verification, optional authenticator 2FA, installable PWA, and Capacitor Android build.",
    ],
    stack: ["Python", "Django REST", "React / Vite", "PostgreSQL", "OCR Pipeline", "Capacitor"],
    metrics: [
      { label: "OCR", value: "GSTIN · UPI" },
      { label: "Security", value: "2FA & Vault" },
      { label: "Build", value: "Web · APK" },
    ],
    liveUrl: "https://smart-expense-tracker-v3.vercel.app",
    githubUrl: "https://github.com/keerthiprakash18/smart-expense-tracker-v3",
    previewHeader: "smart-expense-tracker-v3.vercel.app",
    previewImage: "/projects/expense-tracker.jpg",
  },
  {
    id: "fairflow",
    title: "FairFlow AI",
    subtitle: "Freelancer Trust & Payment OS",
    categories: ["AI Systems", "Full-Stack"],
    status: "PayPal AI Hackathon 2026",
    statusVariant: "badge-slate",
    icon: ShieldCheck,
    summary:
      "Turns conversational project briefs into structured freelancer agreements with scope-creep checks powered by Google Gemini and PayPal Sandbox Orders v2 capture — zero external NPM dependencies.",
    impact: [
      "Bridges client-freelancer trust with structured milestones and clear no-escrow safeguards.",
      "Includes offline simulated demo mode plus real API provider mode.",
      "Backed by documented DESIGN.md tokens, accessibility checks, and automated quality gates.",
    ],
    stack: ["JavaScript", "Gemini API", "PayPal Orders v2", "Zero Dependencies", "REST API"],
    metrics: [
      { label: "Hackathon", value: "PayPal AI '26" },
      { label: "Deps", value: "Zero NPM" },
      { label: "Checkout", value: "Orders v2" },
    ],
    githubUrl: "https://github.com/keerthiprakash18/fairflow-ai",
    previewHeader: "fairflow-ai · workflow architecture",
    customVisual: "fairflow",
  },
  {
    id: "shopping-analysis",
    title: "Customer Shopping Behaviour Analysis",
    subtitle: "End-to-End Data Analytics Case Study",
    categories: ["Data & BI"],
    status: "Analytics Pipeline",
    statusVariant: "badge-amber",
    icon: BarChart3,
    summary:
      "Complete analyst workflow transforming raw retail customer transaction data through Python cleaning and EDA, PostgreSQL/MySQL business querying, interactive Power BI dashboards, and executive reporting.",
    impact: [
      "Reproducible pipeline across raw ingestion, preprocessing, SQL KPIs, and BI visuals.",
      "Surfaces customer segmentation, spending patterns, and repeat-purchase drivers.",
      "Packaged into presentation-ready findings for business stakeholders.",
    ],
    stack: ["Python", "Pandas", "Matplotlib", "SQL", "PostgreSQL", "Power BI", "Jupyter"],
    metrics: [
      { label: "Stage 1", value: "Python EDA" },
      { label: "Stage 2", value: "SQL KPIs" },
      { label: "Stage 3", value: "Power BI" },
    ],
    githubUrl: "https://github.com/keerthiprakash18/customer_shopping_behaviour_analysis",
    previewHeader: "customer_shopping_behaviour_analysis",
    customVisual: "shopping",
  },
  {
    id: "ai-reporting",
    title: "Smart Daily Report Automation",
    subtitle: "Published IJFMR Research Paper",
    categories: ["Data & BI", "AI Systems"],
    status: "IJFMR · ID 72819",
    statusVariant: "badge-teal",
    icon: FileText,
    summary:
      "Peer-published AI system streamlining workplace daily reporting with voice-to-text input, real-time grammar correction, NLP-structured report generation, Django backend APIs, and an interactive export dashboard.",
    impact: [
      "Cut manual daily reporting turnaround time by over 70% in practical workflows.",
      "Integrates speech-to-text, grammar refinement, and automated structured exports.",
      "Published in International Journal for Multidisciplinary Research (IJFMR), Vol. 8 Issue 2 (Mar–Apr 2026).",
    ],
    stack: ["Python", "Django", "NLP", "Voice-to-Text", "Grammar AI", "REST API"],
    metrics: [
      { label: "Paper ID", value: "260272819" },
      { label: "Journal", value: "IJFMR Vol. 8" },
      { label: "Pages", value: "7-Page PDF" },
    ],
    liveUrl: "https://www.ijfmr.com/research-paper.php?id=72819",
    previewHeader: "ijfmr.com · Paper ID 72819",
    customVisual: "reporting",
  },
];

const FILTERS: CategoryFilter[] = ["All", "Data & BI", "AI Systems", "Full-Stack"];

function CustomProjectVisual({ kind }: { kind: "fairflow" | "shopping" | "reporting" }) {
  if (kind === "fairflow") {
    const steps = [
      { icon: FileText, label: "Project Brief", sub: "Raw chat scope" },
      { icon: Sparkles, label: "Gemini AI", sub: "Structured terms" },
      { icon: ShieldCheck, label: "PayPal v2", sub: "Sandbox capture" },
    ];
    return (
      <div
        style={{
          height: "100%",
          width: "100%",
          background: "linear-gradient(145deg, #0b1420 0%, #0f1b24 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "1.2rem",
          gap: "0.95rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.4rem" }}>
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.label} style={{ display: "flex", alignItems: "center", gap: "0.4rem", flex: 1 }}>
                <div
                  style={{
                    flex: 1,
                    padding: "0.65rem 0.5rem",
                    borderRadius: "10px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(45, 212, 191, 0.22)",
                    textAlign: "center",
                  }}
                >
                  <Icon size={15} style={{ color: "#2dd4bf", margin: "0 auto 0.25rem", display: "block" }} />
                  <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "#f1f5f9" }}>{step.label}</div>
                  <div style={{ fontSize: "0.6rem", color: "#94a3b8" }}>{step.sub}</div>
                </div>
                {i < steps.length - 1 && (
                  <ArrowRight size={13} style={{ color: "#2dd4bf", flexShrink: 0, opacity: 0.7 }} />
                )}
              </div>
            );
          })}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.64rem",
            color: "#94a3b8",
            padding: "0.42rem 0.7rem",
            borderRadius: "8px",
            background: "rgba(20, 184, 166, 0.08)",
            border: "1px solid rgba(20, 184, 166, 0.2)",
          }}
        >
          <span>PAYPAL AI HACKATHON 2026</span>
          <span style={{ color: "#5eead4" }}>ZERO NPM DEPS</span>
        </div>
      </div>
    );
  }

  if (kind === "shopping") {
    const bars = [
      { label: "Seg A", pct: 86 },
      { label: "Seg B", pct: 64 },
      { label: "Seg C", pct: 74 },
      { label: "Seg D", pct: 52 },
      { label: "Seg E", pct: 92 },
      { label: "Seg F", pct: 68 },
    ];
    return (
      <div
        style={{
          height: "100%",
          width: "100%",
          background: "linear-gradient(145deg, #0b1118 0%, #101922 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "1rem 1.2rem",
        }}
      >
        <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
          {[
            { icon: FileSpreadsheet, label: "Raw CSV" },
            { icon: Database, label: "SQL KPIs" },
            { icon: BarChart3, label: "Power BI" },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <span
                key={s.label}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.3rem",
                  padding: "0.2rem 0.5rem",
                  borderRadius: "6px",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  fontSize: "0.62rem",
                  color: "#cbd5e1",
                  fontFamily: "var(--font-mono), monospace",
                }}
              >
                <Icon size={11} style={{ color: "#fbbf24" }} />
                {s.label}
              </span>
            );
          })}
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: "0.55rem", height: "86px", paddingTop: "0.4rem" }}>
          {bars.map((b) => (
            <div key={b.label} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "0.25rem", height: "100%", justifyContent: "flex-end" }}>
              <div
                style={{
                  width: "100%",
                  height: `${b.pct}%`,
                  borderRadius: "5px 5px 2px 2px",
                  background:
                    b.pct >= 85
                      ? "linear-gradient(180deg, #2dd4bf 0%, #0d9488 100%)"
                      : "rgba(148, 163, 184, 0.35)",
                }}
              />
              <span style={{ fontSize: "0.56rem", color: "#94a3b8", fontFamily: "var(--font-mono), monospace" }}>
                {b.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        background: "linear-gradient(145deg, #0b141a 0%, #0e1d1c 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "1.15rem 1.25rem",
        gap: "0.85rem",
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "0.75rem" }}>
        <div>
          <div style={{ fontSize: "0.62rem", color: "#5eead4", fontFamily: "var(--font-mono), monospace", letterSpacing: "0.08em" }}>
            IJFMR · VOL 8 ISSUE 2
          </div>
          <div style={{ fontSize: "1.55rem", fontWeight: 800, color: "#f8fafc", letterSpacing: "-0.03em", lineHeight: 1.15 }}>
            70%+ Faster
          </div>
        </div>
        <div
          style={{
            padding: "0.3rem 0.6rem",
            borderRadius: "8px",
            background: "rgba(16, 185, 129, 0.16)",
            border: "1px solid rgba(16, 185, 129, 0.35)",
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.65rem",
            color: "#6ee7b7",
          }}
        >
          2–3 hrs/day saved
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.45rem" }}>
        {["Voice-to-Text", "Grammar AI", "Django + NLP"].map((pill) => (
          <div
            key={pill}
            style={{
              padding: "0.42rem 0.4rem",
              borderRadius: "7px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              textAlign: "center",
              fontSize: "0.64rem",
              color: "#cbd5e1",
              fontWeight: 500,
            }}
          >
            {pill}
          </div>
        ))}
      </div>
    </div>
  );
}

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
            <div className="section-eyebrow">03 / Selected Work</div>
            <h2 className="section-title">
              Projects &amp; <span className="text-accent-gradient">Case Studies</span>
            </h2>
            <p className="section-subtitle">
              Real products, analytics pipelines, and published research — featuring live previews
              straight from production.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            style={{
              display: "inline-flex",
              flexWrap: "wrap",
              gap: "0.25rem",
              padding: "4px",
              borderRadius: "999px",
              background: "var(--bg-surface-soft)",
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
                    color: selected ? "var(--btn-primary-fg)" : "var(--fg-secondary)",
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
                        background: "var(--btn-primary-bg)",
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

        <motion.div
          layout
          className="projects-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "1.3rem",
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
                  className="surface-card project-card"
                  style={{
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  {/* Top Browser Frame with Real Screenshot or Custom Visual */}
                  <div
                    style={{
                      borderBottom: "1px solid var(--border-subtle)",
                      background: "#0a0e14",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0.45rem 0.85rem",
                        background: "rgba(255,255,255,0.03)",
                        borderBottom: "1px solid rgba(255,255,255,0.07)",
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.66rem",
                        color: "#94a3b8",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "rgba(255,255,255,0.2)" }} />
                        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "rgba(255,255,255,0.2)" }} />
                        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#14b8a6" }} />
                      </div>
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {project.previewHeader}
                      </span>
                    </div>

                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        aspectRatio: "16 / 9",
                        overflow: "hidden",
                      }}
                    >
                      {project.previewImage ? (
                        <Image
                          src={project.previewImage}
                          alt={`${project.title} live preview`}
                          fill
                          sizes="(max-width: 900px) 100vw, 560px"
                          className="project-preview-img"
                          style={{ objectFit: "cover", objectPosition: "top center" }}
                        />
                      ) : project.customVisual ? (
                        <CustomProjectVisual kind={project.customVisual} />
                      ) : null}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div
                    style={{
                      padding: "1.35rem 1.45rem 1.25rem",
                      display: "flex",
                      flexDirection: "column",
                      flex: 1,
                      justifyContent: "space-between",
                      gap: "1rem",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "0.6rem",
                          marginBottom: "0.65rem",
                          flexWrap: "wrap",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                          <Icon size={15} style={{ color: "var(--accent)", flexShrink: 0 }} />
                          <span style={{ fontSize: "0.74rem", color: "var(--fg-muted)", fontWeight: 500 }}>
                            {project.subtitle}
                          </span>
                        </div>
                        <span className={`badge ${project.statusVariant}`}>{project.status}</span>
                      </div>

                      <h3
                        style={{
                          margin: "0 0 0.75rem",
                          fontSize: "1.24rem",
                          fontWeight: 700,
                          letterSpacing: "-0.025em",
                          color: "var(--fg-bright)",
                        }}
                      >
                        {project.title}
                      </h3>

                      {/* Quick 3-Stat Row */}
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                          gap: "0.5rem",
                          padding: "0.6rem 0.75rem",
                          borderRadius: "10px",
                          background: "var(--bg-surface-soft)",
                          border: "1px solid var(--border-subtle)",
                          marginBottom: "0.95rem",
                        }}
                      >
                        {project.metrics.map((m) => (
                          <div key={m.label} style={{ minWidth: 0 }}>
                            <div style={{ fontSize: "0.62rem", color: "var(--fg-muted)" }}>{m.label}</div>
                            <div
                              className="tabular-nums"
                              style={{
                                fontFamily: "var(--font-mono), monospace",
                                fontSize: "0.72rem",
                                fontWeight: 600,
                                color: "var(--fg-bright)",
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

                      {/* Inner Tab Switcher */}
                      <div
                        style={{
                          display: "inline-flex",
                          gap: "0.2rem",
                          padding: "3px",
                          borderRadius: "8px",
                          background: "var(--bg-surface-soft)",
                          border: "1px solid var(--border-subtle)",
                          marginBottom: "0.75rem",
                        }}
                      >
                        {(["overview", "impact", "stack"] as const).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setActiveTabs((prev) => ({ ...prev, [project.id]: t }))}
                            style={{
                              padding: "0.26rem 0.68rem",
                              borderRadius: "6px",
                              border: "none",
                              fontSize: "0.71rem",
                              fontWeight: 600,
                              textTransform: "capitalize",
                              cursor: "pointer",
                              background: tab === t ? "var(--accent-soft)" : "transparent",
                              color: tab === t ? "var(--accent)" : "var(--fg-muted)",
                              transition: "all 0.15s ease",
                            }}
                          >
                            {t}
                          </button>
                        ))}
                      </div>

                      <div style={{ minHeight: "76px" }}>
                        {tab === "overview" && (
                          <p style={{ margin: 0, fontSize: "0.855rem", color: "var(--fg-secondary)", lineHeight: 1.65 }}>
                            {project.summary}
                          </p>
                        )}
                        {tab === "impact" && (
                          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                            {project.impact.map((bullet, i) => (
                              <li key={i} style={{ display: "flex", gap: "0.45rem", fontSize: "0.82rem", color: "var(--fg-primary)", lineHeight: 1.5 }}>
                                <CheckCircle2 size={14} style={{ color: "var(--accent)", flexShrink: 0, marginTop: "3px" }} />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {tab === "stack" && (
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.36rem" }}>
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                style={{
                                  padding: "0.22rem 0.56rem",
                                  borderRadius: "6px",
                                  background: "var(--bg-surface-soft)",
                                  border: "1px solid var(--border-subtle)",
                                  color: "var(--fg-bright)",
                                  fontFamily: "var(--font-mono), monospace",
                                  fontSize: "0.7rem",
                                }}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Footer */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.55rem",
                        paddingTop: "0.95rem",
                        borderTop: "1px solid var(--border-subtle)",
                        flexWrap: "wrap",
                      }}
                    >
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary"
                          style={{ padding: "0.42rem 0.92rem", fontSize: "0.77rem" }}
                        >
                          <span>{project.id === "ai-reporting" ? "Read Paper" : "Live Demo"}</span>
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                      {project.id === "ai-reporting" && (
                        <a
                          href="https://www.ijfmr.com/papers/2026/2/72819.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary"
                          style={{ padding: "0.42rem 0.92rem", fontSize: "0.77rem" }}
                        >
                          <FileText size={13} />
                          <span>Paper PDF</span>
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary"
                          style={{ padding: "0.42rem 0.92rem", fontSize: "0.77rem" }}
                        >
                          <GithubIcon size={13} />
                          <span>Source Code</span>
                        </a>
                      )}
                      {!project.liveUrl && !project.githubUrl && (
                        <a
                          href="#experience"
                          className="btn-secondary"
                          style={{ padding: "0.42rem 0.92rem", fontSize: "0.77rem" }}
                        >
                          <FileText size={13} />
                          <span>Citation Details</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Additional Build Strip: LUCIFER Assistant */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4 }}
          className="surface-card"
          style={{
            marginTop: "1.25rem",
            padding: "1.2rem 1.45rem",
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
                background: "var(--accent-soft)",
                border: "1px solid var(--accent-border)",
                color: "var(--accent)",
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
                <span style={{ fontSize: "0.92rem", fontWeight: 700, color: "var(--fg-bright)" }}>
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
        .project-preview-img {
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .project-card:hover .project-preview-img {
          transform: scale(1.035);
        }
        @media (max-width: 900px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
