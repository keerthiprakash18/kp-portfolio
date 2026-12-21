"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, MessageSquare, Send, X } from "lucide-react";

const QUICK_QUESTIONS = [
  "Target roles",
  "Top skills",
  "FC Arena",
  "MatchMind Hybrid",
  "FairFlow AI",
  "Expense Tracker",
  "IJFMR paper",
  "Availability",
];

interface Message {
  role: "user" | "assistant";
  lines: string[];
}

function getAnswerLines(question: string): string[] {
  const q = question.toLowerCase();

  if (q.includes("role") || q.includes("job") || q.includes("target") || q.includes("hire")) {
    return [
      "Keerthi Prakash T is targeting Data Analyst, Business Analyst, and BI Analyst roles.",
      "• Core focus: SQL, PostgreSQL, Python (Pandas/NumPy), Power BI, and Advanced Excel",
      "• Training: AccioJob Data Analytics (6-mo) & PwC Business Analytics Program",
      "• Availability: Open for immediate placement or internship (Tamil Nadu & remote).",
    ];
  }
  if (q.includes("skill") || q.includes("stack") || q.includes("sql") || q.includes("python") || q.includes("power bi")) {
    return [
      "Technical strengths across analytics and engineering:",
      "• Data & BI: SQL, PostgreSQL, Power BI (DAX), Excel, Power Query, KPI & MIS reporting",
      "• Analytics: Python, Pandas, NumPy, EDA, statistical analysis, automated reporting",
      "• Full-Stack & AI: Next.js, NestJS, Django REST, React, Prisma, Redis, Firebase AI Logic, OCR.",
    ];
  }
  if (q.includes("fc arena") || q.includes("esport") || q.includes("tournament")) {
    return [
      "FC Arena (fcarena.in) is a live football esports tournament management platform:",
      "• Supports SOLO, DUO & TEAM modes with Round-Robin and Knockout brackets (200+ players)",
      "• Includes OTP auth, Match Center, anti-duplicate score validation & live standings",
      "• Stack: TypeScript, Next.js, NestJS, PostgreSQL, Prisma, Redis.",
    ];
  }
  if (q.includes("matchmind") || q.includes("hybrid") || q.includes("football")) {
    return [
      "MatchMind Hybrid (matchmind-hybrid.vercel.app) is a hybrid AI football coaching workspace:",
      "• Built for #BuildHybridAI 2026 using Firebase AI Logic (Gemini Nano + Gemini Cloud fallback)",
      "• 50-event notebook with deterministic coaching signals kept separate from generative AI",
      "• Includes inference provenance receipts, CSV export, and Markdown coaching briefs.",
    ];
  }
  if (q.includes("fairflow") || q.includes("paypal") || q.includes("hackathon")) {
    return [
      "FairFlow AI is a PayPal AI Hackathon 2026 submission for freelancer-client trust:",
      "• Converts conversational briefs into structured agreements using Google Gemini",
      "• Uses PayPal Sandbox Orders v2 for payment capture with zero NPM dependencies",
      "• Repo: github.com/keerthiprakash18/fairflow-ai",
    ];
  }
  if (q.includes("expense") || q.includes("ocr") || q.includes("finance")) {
    return [
      "Smart Expense Tracker V3 (smart-expense-tracker-v3.vercel.app) is a personal finance platform:",
      "• Automatic receipt OCR (camera/image/PDF) extracting merchant, GSTIN, tax & UPI ref",
      "• Category budgets, credit-card utilization, recurring rules, and email 2FA",
      "• Built with Django REST, React/Vite, PostgreSQL, PWA, and Capacitor Android.",
    ];
  }
  if (q.includes("shopping") || q.includes("behaviour") || q.includes("customer")) {
    return [
      "Customer Shopping Behaviour Analysis is an end-to-end analytics project:",
      "• Python (Pandas) cleaning & EDA → SQL business querying → Power BI dashboards",
      "• Repo: github.com/keerthiprakash18/customer_shopping_behaviour_analysis",
    ];
  }
  if (q.includes("paper") || q.includes("research") || q.includes("ijfmr") || q.includes("report")) {
    return [
      "Published research paper:",
      "• Title: Smart Daily Report Automation System Using AI",
      "• Venue: IJFMR, Vol. 8 Issue 2 (Mar–Apr 2026) · Paper ID: 72819",
      "• Impact: Cut reporting turnaround by 70%+ and saved 2–3 hours of manual work daily.",
    ];
  }
  if (q.includes("education") || q.includes("degree") || q.includes("college") || q.includes("cgpa")) {
    return [
      "Education & training:",
      "• B.Tech in Artificial Intelligence & Data Science — CARE College of Engineering (2022–2026)",
      "• CGPA: 7.29 / 10",
      "• Internships: Corizo EdTech (Data Science) & Kaashiv InfoTech (Networking).",
    ];
  }
  if (q.includes("avail") || q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("reach")) {
    return [
      "Yes — currently open to Data, BI & Business Analyst roles!",
      "• Email: keerthiprakash.kp33@gmail.com",
      "• Phone: +91 63819 81530",
      "• GitHub: github.com/keerthiprakash18",
      "• LinkedIn: linkedin.com/in/keerthiprakasht",
    ];
  }
  return [
    "I can share verified details about Keerthi's background and work. Try asking about:",
    "• Target roles, education, or skills (SQL, Python, Power BI, Excel)",
    "• FC Arena, MatchMind Hybrid, FairFlow AI, or Smart Expense Tracker V3",
    "• IJFMR research paper (Paper ID: 72819) or contact details.",
  ];
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      lines: [
        "Hi! Ask me anything about Keerthi Prakash T's analytics skills, live projects (FC Arena, MatchMind Hybrid, FairFlow AI, Expense Tracker V3), published research, or availability.",
      ],
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = getAnswerLines(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: "user", lines: [trimmed] },
      { role: "assistant", lines: reply },
    ]);
    setInput("");
  };

  return (
    <>
      {/* Floating Trigger */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
        aria-expanded={open}
        style={{
          position: "fixed",
          bottom: "1.5rem",
          right: "1.5rem",
          zIndex: 180,
          width: "52px",
          height: "52px",
          borderRadius: "999px",
          background: "linear-gradient(145deg, #2563eb, #0ea5e9)",
          border: "1px solid rgba(255,255,255,0.22)",
          color: "#ffffff",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 12px 32px -6px rgba(37, 99, 235, 0.65)",
        }}
      >
        {open ? <X size={20} /> : <MessageSquare size={20} />}
      </motion.button>

      {/* Drawer */}
      <AnimatePresence>
        {open && (
          <motion.aside
            aria-label="Portfolio Assistant"
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            style={{
              position: "fixed",
              bottom: "5.25rem",
              right: "1.5rem",
              zIndex: 179,
              width: "min(390px, calc(100vw - 2rem))",
              maxHeight: "min(540px, calc(100vh - 8rem))",
              display: "flex",
              flexDirection: "column",
              borderRadius: "18px",
              background: "rgba(10, 14, 23, 0.95)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid var(--border-default)",
              boxShadow: "var(--shadow-lg)",
              overflow: "hidden",
              transformOrigin: "bottom right",
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: "0.9rem 1.1rem",
                borderBottom: "1px solid var(--border-subtle)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: "rgba(255,255,255,0.025)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "9px",
                    background: "rgba(56, 189, 248, 0.14)",
                    border: "1px solid rgba(56, 189, 248, 0.25)",
                    color: "#38bdf8",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Bot size={16} />
                </div>
                <div>
                  <div style={{ fontSize: "0.86rem", fontWeight: 700, color: "#f8fafc" }}>
                    Portfolio Guide
                  </div>
                  <div style={{ fontSize: "0.7rem", color: "#6ee7b7", display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <span className="status-beacon" style={{ width: 6, height: 6 }} />
                    Instant answers
                  </div>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close assistant"
                onClick={() => setOpen(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--fg-muted)",
                  cursor: "pointer",
                  padding: "0.25rem",
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "1rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                  }}
                >
                  <div
                    style={{
                      maxWidth: "88%",
                      padding: "0.65rem 0.85rem",
                      borderRadius: msg.role === "user" ? "13px 13px 4px 13px" : "13px 13px 13px 4px",
                      background:
                        msg.role === "user"
                          ? "linear-gradient(135deg, #2563eb, #0ea5e9)"
                          : "rgba(255, 255, 255, 0.05)",
                      border: msg.role === "user" ? "none" : "1px solid var(--border-subtle)",
                      fontSize: "0.81rem",
                      lineHeight: 1.55,
                      color: msg.role === "user" ? "#ffffff" : "#e2e8f0",
                    }}
                  >
                    {msg.lines.map((line, lIdx) => (
                      <div key={lIdx} style={{ marginTop: lIdx === 0 ? 0 : "0.25rem" }}>
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Wrapped Quick Chips (Zero horizontal overflow clipping) */}
            <div
              style={{
                padding: "0.65rem 0.85rem",
                borderTop: "1px solid var(--border-subtle)",
                display: "flex",
                flexWrap: "wrap",
                gap: "0.35rem",
                background: "rgba(255,255,255,0.015)",
              }}
            >
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => send(q)}
                  style={{
                    padding: "0.26rem 0.58rem",
                    borderRadius: "999px",
                    background: "rgba(56, 189, 248, 0.09)",
                    border: "1px solid rgba(56, 189, 248, 0.22)",
                    color: "#7dd3fc",
                    fontSize: "0.69rem",
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              style={{
                padding: "0.7rem",
                borderTop: "1px solid var(--border-subtle)",
                display: "flex",
                gap: "0.5rem",
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects, research..."
                className="form-field"
                style={{ padding: "0.5rem 0.75rem", fontSize: "0.82rem" }}
              />
              <button
                type="submit"
                aria-label="Send message"
                className="btn-accent"
                style={{ padding: "0.5rem 0.85rem", borderRadius: "8px" }}
              >
                <Send size={14} />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
