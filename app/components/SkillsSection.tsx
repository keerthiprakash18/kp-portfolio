"use client";

import { motion } from "framer-motion";
import { BarChart3, Cpu, Database, LineChart } from "lucide-react";

const SKILL_GROUPS = [
  {
    title: "Data & Analytics",
    subtitle: "Querying, cleaning, and transforming raw datasets into reliable metrics.",
    icon: Database,
    accent: "#38bdf8",
    skills: [
      { name: "SQL (PostgreSQL / MySQL)", level: 90, note: "CTEs, window functions, joins, indexing" },
      { name: "Microsoft Excel (Advanced)", level: 88, note: "Pivot tables, XLOOKUP, Power Query, MIS" },
      { name: "Python (Pandas, NumPy)", level: 82, note: "EDA, ETL pipelines, automation scripts" },
      { name: "Statistical Analysis", level: 78, note: "Distributions, variance, trend detection" },
    ],
  },
  {
    title: "Business Intelligence",
    subtitle: "Translating metrics into executive dashboards and clear narratives.",
    icon: LineChart,
    accent: "#818cf8",
    skills: [
      { name: "Power BI & DAX", level: 85, note: "Interactive KPI dashboards & drill-downs" },
      { name: "Business Analysis", level: 84, note: "Requirement framing & stakeholder reporting" },
      { name: "KPI Definition & Reporting", level: 82, note: "Automated daily/weekly executive views" },
      { name: "Data Storytelling", level: 80, note: "Insight synthesis & actionable recs" },
    ],
  },
  {
    title: "Full-Stack Product Delivery",
    subtitle: "Turning analytical workflows into deployed, database-backed web apps.",
    icon: BarChart3,
    accent: "#60a5fa",
    skills: [
      { name: "PostgreSQL & Prisma Design", level: 82, note: "Normalized schemas, constraints, pooling" },
      { name: "Django REST Framework", level: 78, note: "Auth, JWT, OCR APIs, CSV exports" },
      { name: "React / TypeScript / Next.js", level: 76, note: "Responsive UI, data visualizations" },
      { name: "Git, Docker & Cloud Deploy", level: 80, note: "Vercel, Railway, VPS, GitHub Actions" },
    ],
  },
  {
    title: "AI & Automation Systems",
    subtitle: "Shipping practical AI features with grounded verification and guardrails.",
    icon: Cpu,
    accent: "#34d399",
    skills: [
      { name: "AI-Assisted Engineering", level: 86, note: "Rapid prototyping, audits & refactoring" },
      { name: "Prompt & Workflow Design", level: 82, note: "Structured outputs & evaluation checks" },
      { name: "OCR & Document Pipelines", level: 74, note: "Receipt parsing (GSTIN, UPI, totals)" },
      { name: "Hybrid AI (Gemini Nano / Cloud)", level: 72, note: "Firebase AI Logic on-device + fallback" },
    ],
  },
];

const TOOLS = [
  "Power BI",
  "PostgreSQL",
  "MySQL Workbench",
  "pgAdmin",
  "Excel & Power Query",
  "Python 3",
  "Pandas & NumPy",
  "Jupyter Notebook",
  "Git & GitHub",
  "VS Code",
  "Supabase",
  "Railway",
  "Vercel",
  "Docker",
  "Firebase AI Logic",
  "Capacitor Android",
];

export default function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: "2.75rem" }}
        >
          <div className="section-eyebrow">Capabilities</div>
          <h2 className="section-title">
            Skills &amp; <span className="text-accent-gradient">Technical Stack</span>
          </h2>
          <p className="section-subtitle">
            SQL, Python, Excel, and Power BI lead my analytics workflow — reinforced by full-stack
            engineering and applied AI so insights ship as working tools.
          </p>
        </motion.div>

        {/* Balanced 2×2 Grid */}
        <div
          className="skills-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "1.15rem",
            marginBottom: "1.5rem",
          }}
        >
          {SKILL_GROUPS.map((group, gIdx) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.42, delay: gIdx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="surface-card"
                style={{ padding: "1.65rem 1.75rem" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      background: `${group.accent}18`,
                      border: `1px solid ${group.accent}38`,
                      color: group.accent,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={17} />
                  </div>
                  <h3 style={{ margin: 0, fontSize: "1.02rem", fontWeight: 700, color: "#f8fafc", letterSpacing: "-0.015em" }}>
                    {group.title}
                  </h3>
                </div>
                <p style={{ margin: "0 0 1.35rem", fontSize: "0.84rem", color: "var(--fg-secondary)", lineHeight: 1.55 }}>
                  {group.subtitle}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {group.skills.map((skill) => (
                    <div key={skill.name}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          gap: "0.5rem",
                          marginBottom: "0.3rem",
                        }}
                      >
                        <span style={{ fontSize: "0.855rem", fontWeight: 600, color: "#f1f5f9" }}>
                          {skill.name}
                        </span>
                        <span
                          className="tabular-nums"
                          style={{
                            fontFamily: "var(--font-mono), monospace",
                            fontSize: "0.74rem",
                            color: group.accent,
                            fontWeight: 600,
                          }}
                        >
                          {skill.level}%
                        </span>
                      </div>

                      {/* Reliable Progress Track & Animated Bar */}
                      <div
                        style={{
                          width: "100%",
                          height: "6px",
                          borderRadius: "999px",
                          background: "rgba(255, 255, 255, 0.07)",
                          overflow: "hidden",
                        }}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: "some" }}
                          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                          style={{
                            height: "100%",
                            borderRadius: "999px",
                            background: `linear-gradient(90deg, ${group.accent}cc 0%, ${group.accent} 100%)`,
                            boxShadow: `0 0 12px ${group.accent}55`,
                          }}
                        />
                      </div>

                      <div style={{ fontSize: "0.74rem", color: "var(--fg-muted)", marginTop: "0.28rem" }}>
                        {skill.note}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Tools & Platforms Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4 }}
          className="surface-card"
          style={{ padding: "1.4rem 1.75rem" }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--fg-muted)",
              marginBottom: "0.85rem",
            }}
          >
            Tools &amp; Platforms
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.48rem" }}>
            {TOOLS.map((tool) => (
              <span
                key={tool}
                style={{
                  padding: "0.3rem 0.72rem",
                  borderRadius: "999px",
                  background: "rgba(255, 255, 255, 0.035)",
                  border: "1px solid var(--border-subtle)",
                  color: "#cbd5e1",
                  fontSize: "0.76rem",
                  fontFamily: "var(--font-mono), monospace",
                }}
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .skills-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
