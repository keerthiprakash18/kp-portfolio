"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Database,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const METRICS = [
  { value: "200+", label: "FC Arena Players" },
  { value: "70%+", label: "Report Time Cut" },
  { value: "7.29", label: "CGPA · AI & DS" },
  { value: "IJFMR", label: "Published Paper" },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        zIndex: 1,
        paddingTop: "clamp(104px, 12vh, 134px)",
        paddingBottom: "4.25rem",
        minHeight: "min(96vh, 920px)",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="container">
        <div
          className="hero-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.25fr) minmax(0, 0.75fr)",
            gap: "clamp(2.5rem, 5vw, 4.5rem)",
            alignItems: "center",
          }}
        >
          {/* Left Column — Text First on Desktop & Mobile */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Availability Status */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.6rem",
                padding: "0.35rem 0.85rem",
                borderRadius: "999px",
                background: "var(--badge-emerald-bg)",
                border: "1px solid var(--badge-emerald-border)",
                marginBottom: "1.5rem",
              }}
            >
              <span className="status-beacon" />
              <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--badge-emerald-fg)" }}>
                Open to Data, BI &amp; Business Analyst roles
              </span>
            </div>

            {/* Name */}
            <h1
              style={{
                fontSize: "clamp(2.7rem, 5.4vw, 4.55rem)",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                lineHeight: 1.03,
                color: "var(--fg-bright)",
                margin: "0 0 1rem",
              }}
            >
              Keerthi{" "}
              <span className="text-accent-gradient">Prakash T</span>
            </h1>

            {/* Subtitle */}
            <p
              style={{
                fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
                fontWeight: 600,
                letterSpacing: "-0.02em",
                lineHeight: 1.38,
                color: "var(--fg-bright)",
                margin: "0 0 1.25rem",
                maxWidth: "580px",
              }}
            >
              Turning raw data into clear business decisions.{" "}
              <span style={{ color: "var(--fg-secondary)", fontWeight: 500 }}>
                Shipping AI-powered products end to end.
              </span>
            </p>

            {/* Bio */}
            <p
              style={{
                fontSize: "0.98rem",
                color: "var(--fg-secondary)",
                lineHeight: 1.72,
                maxWidth: "560px",
                margin: "0 0 1.9rem",
              }}
            >
              B.Tech in Artificial Intelligence &amp; Data Science graduate from{" "}
              <strong style={{ color: "var(--fg-bright)", fontWeight: 600 }}>
                CARE College of Engineering
              </strong>{" "}
              (2022–2026). Hands-on with SQL, PostgreSQL, Python, Power BI, and Advanced Excel —
              paired with live production builds like{" "}
              <strong style={{ color: "var(--fg-bright)", fontWeight: 600 }}>FC Arena</strong>{" "}
              (200+ players),{" "}
              <strong style={{ color: "var(--fg-bright)", fontWeight: 600 }}>MatchMind Hybrid</strong>,
              and{" "}
              <strong style={{ color: "var(--fg-bright)", fontWeight: 600 }}>
                Smart Expense Tracker V3
              </strong>
              .
            </p>

            {/* CTAs */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.75rem" }}>
              <a href="#projects" className="btn-primary">
                <span>View Selected Work</span>
                <ArrowRight size={15} />
              </a>
              <a href="#datalab" className="btn-accent">
                <Database size={15} />
                <span>Try SQL Data Lab</span>
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Download size={15} />
                <span>Resume PDF</span>
              </a>
            </div>

            {/* Social Row */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "1.25rem",
                fontSize: "0.825rem",
                color: "var(--fg-muted)",
              }}
            >
              <a
                href="https://github.com/keerthiprakash18"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-meta-link"
              >
                <GithubIcon size={15} />
                <span>github.com/keerthiprakash18</span>
              </a>
              <a
                href="https://linkedin.com/in/keerthiprakasht"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-meta-link"
              >
                <LinkedinIcon size={15} />
                <span>LinkedIn</span>
              </a>
              <a href="mailto:keerthiprakash.kp33@gmail.com" className="hero-meta-link">
                <Mail size={15} />
                <span>Email</span>
              </a>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                <MapPin size={14} />
                Tamil Nadu, India
              </span>
            </div>
          </motion.div>

          {/* Right Column — Clean Editorial Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
          >
            <div
              className="surface-card"
              style={{
                width: "100%",
                maxWidth: "348px",
                padding: "12px",
                borderRadius: "22px",
                border: "1px solid var(--border-default)",
                boxShadow: "var(--shadow-lg)",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "4 / 4.5",
                  borderRadius: "14px",
                  overflow: "hidden",
                  background: "var(--bg-elevated)",
                }}
              >
                <Image
                  src="/profile.jpg"
                  alt="Keerthi Prakash T"
                  fill
                  sizes="(max-width: 900px) 90vw, 348px"
                  style={{ objectFit: "cover", objectPosition: "center 12%" }}
                  priority
                />
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0.95rem 0.5rem 0.35rem",
                  gap: "0.5rem",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "0.9rem",
                      fontWeight: 700,
                      color: "var(--fg-bright)",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    Keerthi Prakash T
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--fg-secondary)" }}>
                    Data Analyst · AI &amp; DS &apos;26
                  </div>
                </div>
                <span className="badge badge-teal">AccioJob · PwC</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="hero-metrics"
          style={{
            marginTop: "3.5rem",
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: "0.85rem",
          }}
        >
          {METRICS.map((item) => (
            <div
              key={item.label}
              className="surface-card"
              style={{
                padding: "1.15rem 1.25rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.2rem",
              }}
            >
              <span
                className="tabular-nums"
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "clamp(1.35rem, 2.2vw, 1.7rem)",
                  fontWeight: 700,
                  color: "var(--fg-bright)",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.2,
                }}
              >
                {item.value}
              </span>
              <span style={{ fontSize: "0.78rem", color: "var(--fg-secondary)" }}>
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .hero-meta-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: var(--fg-secondary);
          text-decoration: none;
          transition: color 0.18s ease;
        }
        .hero-meta-link:hover {
          color: var(--accent);
        }
        @media (max-width: 920px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
        @media (max-width: 640px) {
          .hero-metrics {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            margin-top: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
