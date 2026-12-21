"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Copy,
  FileText,
  GraduationCap,
  Network,
  TrendingUp,
} from "lucide-react";

const TIMELINE = [
  {
    icon: Briefcase,
    title: "Data Science Intern",
    org: "Corizo EdTech Pvt Ltd",
    period: "Aug 2025 – Sep 2025",
    location: "Remote",
    description:
      "Worked on structured business analytics case studies, building Excel-based analytical reports, conducting exploratory data analysis in Python, and translating patterns into clear recommendations.",
    tags: ["Python", "Pandas", "Excel", "EDA"],
  },
  {
    icon: Network,
    title: "Networking Intern",
    org: "Kaashiv InfoTech",
    period: "Aug 2024 – Sep 2024",
    location: "Chennai, India",
    description:
      "Hands-on practical training in network architecture fundamentals, troubleshooting workflows, system administration basics, and structured technical documentation.",
    tags: ["Networking", "Troubleshooting", "Documentation"],
  },
  {
    icon: GraduationCap,
    title: "B.Tech — Artificial Intelligence & Data Science",
    org: "CARE College of Engineering",
    period: "2022 – 2026",
    location: "Trichy, Tamil Nadu",
    description:
      "Undergraduate specialization in AI, machine learning, relational databases, and statistics — graduating with a CGPA of 7.29 / 10 while shipping real software and publishing research.",
    tags: ["AI & ML", "SQL", "Statistics", "CGPA 7.29"],
  },
];

const PROGRAMS = [
  { title: "Data Analytics Program", issuer: "AccioJob", meta: "6-Month Intensive", status: "Ongoing" },
  { title: "Business Analytics Program", issuer: "PricewaterhouseCoopers (PwC)", meta: "2026 Cohort", status: "Ongoing" },
];

const CERTS = [
  { title: "Business Analytics with Excel", issuer: "Simplilearn (SkillUp)", note: "Jun 2023" },
  { title: "Data Science Training & Internship", issuer: "Corizo EdTech", note: "Sep 2025" },
  { title: "Networking Internship & Training", issuer: "Kaashiv InfoTech", note: "Sep 2024" },
  { title: "Power BI & SQL for Analytics", issuer: "Applied Projects", note: "Hands-on" },
];

const CITATION_TEXT =
  'Manjusree K S, Hemamalini C, Keerthi Prakash T, Mrs. S. Nagalakshmi. "Smart Daily Report Automation System Using AI." International Journal for Multidisciplinary Research (IJFMR), Vol. 8, Issue 2, Mar–Apr 2026. Paper ID: IJFMR260272819. https://www.ijfmr.com/research-paper.php?id=72819';

export default function ExperienceSection() {
  const [copiedCitation, setCopiedCitation] = useState(false);

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(CITATION_TEXT);
      setCopiedCitation(true);
      window.setTimeout(() => setCopiedCitation(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section id="experience" className="section">
      <div className="container">
        <div
          className="exp-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.05fr) minmax(0, 0.95fr)",
            gap: "clamp(2.5rem, 5vw, 4rem)",
            alignItems: "start",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="section-eyebrow">05 / Track Record</div>
            <h2 className="section-title" style={{ marginBottom: "2.25rem" }}>
              Experience &amp; <span className="text-accent-gradient">Education</span>
            </h2>

            <div style={{ position: "relative", paddingLeft: "1.65rem" }}>
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "5px",
                  top: "10px",
                  bottom: "10px",
                  width: "1px",
                  background: "linear-gradient(180deg, var(--accent), var(--border-subtle))",
                }}
              />

              <div style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}>
                {TIMELINE.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} style={{ position: "relative" }}>
                      <span
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          left: "-1.65rem",
                          top: "1.5rem",
                          width: "11px",
                          height: "11px",
                          borderRadius: "50%",
                          background: "var(--bg-base)",
                          border: "2px solid var(--accent)",
                        }}
                      />

                      <div className="surface-card" style={{ padding: "1.4rem 1.5rem" }}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            gap: "0.75rem",
                            flexWrap: "wrap",
                            marginBottom: "0.7rem",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem" }}>
                            <div
                              style={{
                                width: "32px",
                                height: "32px",
                                borderRadius: "8px",
                                background: "var(--accent-soft)",
                                border: "1px solid var(--accent-border)",
                                color: "var(--accent)",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                              }}
                            >
                              <Icon size={15} />
                            </div>
                            <div>
                              <h3 style={{ margin: 0, fontSize: "0.98rem", fontWeight: 700, color: "var(--fg-bright)" }}>
                                {item.title}
                              </h3>
                              <div style={{ fontSize: "0.82rem", color: "var(--accent)", fontWeight: 600, marginTop: "0.1rem" }}>
                                {item.org}
                              </div>
                            </div>
                          </div>

                          <div style={{ textAlign: "right" }}>
                            <span className="badge badge-teal">{item.period}</span>
                            <div style={{ fontSize: "0.72rem", color: "var(--fg-muted)", marginTop: "0.28rem" }}>
                              {item.location}
                            </div>
                          </div>
                        </div>

                        <p style={{ margin: "0 0 0.9rem", fontSize: "0.86rem", color: "var(--fg-secondary)", lineHeight: 1.65 }}>
                          {item.description}
                        </p>

                        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.38rem" }}>
                          {item.tags.map((tag) => (
                            <span key={tag} className="badge badge-neutral" style={{ fontSize: "0.68rem" }}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
          >
            <div>
              <h3
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: "var(--fg-bright)",
                  margin: "0 0 0.9rem",
                }}
              >
                <TrendingUp size={16} style={{ color: "var(--accent)" }} />
                Executive &amp; Analytics Programs
              </h3>
              <div className="two-col-mini" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                {PROGRAMS.map((prog) => (
                  <div key={prog.title} className="surface-card" style={{ padding: "1.15rem 1.2rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.45rem" }}>
                      <span className="badge badge-emerald" style={{ fontSize: "0.64rem" }}>{prog.status}</span>
                      <span style={{ fontSize: "0.7rem", color: "var(--fg-muted)" }}>{prog.meta}</span>
                    </div>
                    <div style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--fg-bright)", marginBottom: "0.2rem" }}>
                      {prog.title}
                    </div>
                    <div style={{ fontSize: "0.76rem", color: "var(--fg-secondary)" }}>{prog.issuer}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: "var(--fg-bright)",
                  margin: "0 0 0.9rem",
                }}
              >
                <Award size={16} style={{ color: "var(--accent)" }} />
                Certifications
              </h3>
              <div className="two-col-mini" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                {CERTS.map((cert) => (
                  <div key={cert.title} className="surface-card" style={{ padding: "1.1rem 1.2rem" }}>
                    <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--fg-bright)", lineHeight: 1.4, marginBottom: "0.25rem" }}>
                      {cert.title}
                    </div>
                    <div style={{ fontSize: "0.75rem", color: "var(--fg-secondary)" }}>{cert.issuer}</div>
                    <div style={{ fontSize: "0.7rem", color: "var(--accent)", marginTop: "0.4rem", fontFamily: "var(--font-mono), monospace", fontWeight: 600 }}>
                      {cert.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: "var(--fg-bright)",
                  margin: "0 0 0.9rem",
                }}
              >
                <FileText size={16} style={{ color: "var(--accent)" }} />
                Published Research
              </h3>

              <div
                className="surface-card"
                style={{
                  padding: "1.45rem 1.55rem",
                  borderColor: "var(--accent-border)",
                  background: "var(--accent-soft)",
                }}
              >
                <h4 style={{ margin: "0 0 0.35rem", fontSize: "1.02rem", fontWeight: 700, color: "var(--fg-bright)", lineHeight: 1.38 }}>
                  Smart Daily Report Automation System Using AI
                </h4>
                <div
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.72rem",
                    color: "var(--accent)",
                    fontWeight: 600,
                    marginBottom: "0.75rem",
                  }}
                >
                  IJFMR · Vol. 8 Issue 2 · Mar–Apr 2026 · Paper ID: 72819
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "0.95rem" }}>
                  <span className="badge badge-teal">IJFMR Published</span>
                  <span className="badge badge-slate">NLP &amp; Python</span>
                  <span className="badge badge-emerald">70%+ Time Saved</span>
                </div>

                <p style={{ margin: "0 0 1.1rem", fontSize: "0.85rem", color: "var(--fg-primary)", lineHeight: 1.68 }}>
                  Published in the <strong>International Journal for Multidisciplinary Research (IJFMR)</strong>{" "}
                  (E-ISSN: 2582-2160, Apr 2026). Presents an AI-driven daily reporting platform with
                  voice-to-text conversion, real-time grammar correction, NLP report generation, a
                  Django backend, and an interactive export dashboard.
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  <a
                    href="https://www.ijfmr.com/research-paper.php?id=72819"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ padding: "0.42rem 0.9rem", fontSize: "0.76rem" }}
                  >
                    <span>View Paper</span>
                    <ArrowUpRight size={13} />
                  </a>
                  <a
                    href="https://www.ijfmr.com/papers/2026/2/72819.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{ padding: "0.42rem 0.9rem", fontSize: "0.76rem", background: "var(--bg-card-solid)" }}
                  >
                    <FileText size={13} />
                    <span>PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyCitation}
                    className="btn-secondary"
                    style={{ padding: "0.42rem 0.9rem", fontSize: "0.76rem", background: "var(--bg-card-solid)" }}
                  >
                    {copiedCitation ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedCitation ? "Copied" : "Copy Citation"}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 920px) {
          .exp-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 520px) {
          .two-col-mini {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
