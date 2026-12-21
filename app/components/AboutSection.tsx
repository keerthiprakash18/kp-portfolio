"use client";

import { motion } from "framer-motion";
import { BarChart3, BookOpen, GraduationCap, Layers } from "lucide-react";

const PILLARS = [
  { icon: BarChart3, title: "Data & BI", desc: "SQL, Power BI, Excel, MIS Reporting" },
  { icon: GraduationCap, title: "B.Tech AI & DS", desc: "CARE College of Engg · CGPA 7.29" },
  { icon: Layers, title: "Product Builder", desc: "FC Arena (200+), MatchMind & OCR" },
  { icon: BookOpen, title: "Published Author", desc: "IJFMR Vol. 8 Issue 2 · AI Reporting" },
];

const PROFILE_ROWS = [
  { label: "Full Name", value: "Keerthi Prakash T" },
  { label: "Education", value: "B.Tech — AI & Data Science (2022–2026)" },
  { label: "Institution", value: "CARE College of Engineering" },
  { label: "CGPA", value: "7.29 / 10" },
  { label: "Programs", value: "AccioJob Data Analytics · PwC Business Analytics" },
  { label: "Target Roles", value: "Data Analyst · Business Analyst · BI Analyst" },
  { label: "Location", value: "Tamil Nadu, India (Open to Remote)" },
  { label: "Availability", value: "Immediate Placement / Internship" },
];

const COMPETENCY_GROUPS = [
  {
    label: "Analytics & BI",
    items: ["SQL", "PostgreSQL", "Python", "Pandas", "NumPy", "Power BI", "DAX", "Advanced Excel", "Power Query", "KPI Tracking", "MIS Reporting"],
  },
  {
    label: "Engineering & AI",
    items: ["React", "Next.js", "TypeScript", "NestJS", "Django REST", "Prisma", "Redis", "Firebase AI Logic", "OCR Pipelines", "Docker"],
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div
          className="about-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.05fr) minmax(0, 0.95fr)",
            gap: "clamp(2.5rem, 5vw, 4.5rem)",
            alignItems: "start",
          }}
        >
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="section-eyebrow">01 / About</div>
            <h2 className="section-title">
              Analytics depth meets{" "}
              <span className="text-accent-gradient">real product shipping.</span>
            </h2>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                color: "var(--fg-secondary)",
                fontSize: "0.97rem",
                lineHeight: 1.75,
                marginBottom: "2rem",
              }}
            >
              <p style={{ margin: 0 }}>
                I hold a <strong style={{ color: "var(--fg-bright)" }}>B.Tech in Artificial Intelligence &amp; Data Science</strong> from
                CARE College of Engineering (2022–2026), pairing statistics and machine learning fundamentals
                with day-to-day business analytics.
              </p>
              <p style={{ margin: 0 }}>
                My core toolkit spans <strong style={{ color: "var(--fg-bright)" }}>SQL, PostgreSQL, Python (Pandas, NumPy), Advanced Excel, Power Query, and Power BI</strong> —
                turning messy datasets into clean KPI models, automated MIS reports, and decision-ready dashboards.
                I am also sharpening executive analytics through the <strong style={{ color: "var(--fg-bright)" }}>AccioJob</strong> and{" "}
                <strong style={{ color: "var(--fg-bright)" }}>PwC Business Analytics</strong> programs.
              </p>
              <p style={{ margin: 0 }}>
                Unlike tutorial-only portfolios, I build and operate live software used by real communities:
                from <strong style={{ color: "var(--fg-bright)" }}>FC Arena</strong> (200+ players) and{" "}
                <strong style={{ color: "var(--fg-bright)" }}>MatchMind Hybrid</strong> (on-device + cloud football AI) to
                published IJFMR research that cut manual reporting turnaround by{" "}
                <strong style={{ color: "var(--accent)" }}>70%+</strong>.
              </p>
            </div>

            <div className="about-highlights" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.85rem" }}>
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="surface-card"
                    style={{ padding: "1.15rem 1.2rem", display: "flex", alignItems: "flex-start", gap: "0.85rem" }}
                  >
                    <div
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "9px",
                        background: "var(--accent-soft)",
                        border: "1px solid var(--accent-border)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--accent)",
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={16} />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--fg-bright)", marginBottom: "0.15rem" }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: "0.78rem", color: "var(--fg-secondary)", lineHeight: 1.45 }}>
                        {item.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Profile Table & Competencies */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            <div className="surface-card" style={{ padding: "1.65rem 1.75rem" }}>
              <h3
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  margin: "0 0 1rem",
                }}
              >
                Snapshot
              </h3>
              <dl style={{ margin: 0 }}>
                {PROFILE_ROWS.map((row, idx) => (
                  <div
                    key={row.label}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "110px minmax(0, 1fr)",
                      gap: "0.75rem",
                      padding: "0.62rem 0",
                      borderBottom: idx === PROFILE_ROWS.length - 1 ? "none" : "1px solid var(--border-subtle)",
                      alignItems: "baseline",
                    }}
                  >
                    <dt style={{ fontSize: "0.78rem", color: "var(--fg-muted)", fontWeight: 500 }}>{row.label}</dt>
                    <dd style={{ margin: 0, fontSize: "0.86rem", color: "var(--fg-bright)", fontWeight: 500 }}>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="surface-card" style={{ padding: "1.65rem 1.75rem" }}>
              <h3
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  margin: "0 0 1.1rem",
                }}
              >
                Core Competencies
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {COMPETENCY_GROUPS.map((group) => (
                  <div key={group.label}>
                    <div style={{ fontSize: "0.76rem", color: "var(--fg-muted)", marginBottom: "0.5rem", fontWeight: 500 }}>
                      {group.label}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.42rem" }}>
                      {group.items.map((item) => (
                        <span key={item} className="badge badge-neutral" style={{ fontSize: "0.73rem", padding: "0.28rem 0.65rem", fontWeight: 500 }}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 520px) {
          .about-highlights {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
