"use client";

import { ArrowUpRight } from "lucide-react";

const FOOTER_LINKS = [
  { label: "GitHub", href: "https://github.com/keerthiprakash18" },
  { label: "LinkedIn", href: "https://linkedin.com/in/keerthiprakasht" },
  { label: "Email", href: "mailto:keerthiprakash.kp33@gmail.com" },
  { label: "Resume", href: "/resume.pdf" },
];

export default function Footer() {
  return (
    <footer
      style={{
        position: "relative",
        zIndex: 1,
        borderTop: "1px solid var(--border-subtle)",
        padding: "2rem 0 5.5rem",
        background: "var(--bg-footer)",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        <div style={{ fontSize: "0.85rem", color: "var(--fg-secondary)" }}>
          <strong style={{ color: "var(--fg-bright)", fontWeight: 700 }}>Keerthi Prakash T</strong>{" "}
          <span style={{ color: "var(--fg-muted)" }}>— Data Analyst &amp; AI Product Developer</span>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1.25rem" }}>
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              className="footer-link"
            >
              <span>{link.label}</span>
              {!link.href.startsWith("mailto:") && <ArrowUpRight size={12} />}
            </a>
          ))}
        </div>

        <div style={{ fontSize: "0.75rem", color: "var(--fg-muted)" }}>
          © {new Date().getFullYear()} Keerthi Prakash T
        </div>
      </div>

      <style>{`
        .footer-link {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.8rem;
          color: var(--fg-secondary);
          text-decoration: none;
          transition: color 0.15s ease;
        }
        .footer-link:hover {
          color: var(--accent);
        }
      `}</style>
    </footer>
  );
}
