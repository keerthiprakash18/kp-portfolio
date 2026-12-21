"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const EMAIL = "keerthiprakash.kp33@gmail.com";
const PHONE = "+91 63819 81530";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [lastDraft, setLastDraft] = useState("");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | "draft" | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const copyValue = async (field: "email" | "phone" | "draft", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subjText = form.subject || "Portfolio Inquiry";
    const bodyText = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    setLastDraft(`Subject: ${subjText}\n\n${bodyText}`);
    const subject = encodeURIComponent(subjText);
    const body = encodeURIComponent(bodyText);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 3rem" }}
        >
          <div className="section-eyebrow" style={{ justifyContent: "center" }}>
            06 / Get In Touch
          </div>
          <h2 className="section-title">
            Let&rsquo;s Build Something <span className="text-accent-gradient">Useful</span>
          </h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Open to Data Analyst, Business Analyst, and BI Analyst opportunities — plus
            collaborations on analytics and AI-assisted products.
          </p>
        </motion.div>

        <div
          className="contact-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 1.3fr)",
            gap: "1.5rem",
            alignItems: "start",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45 }}
            style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
          >
            <div className="surface-card" style={{ padding: "1rem 1.15rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
              <a
                href={`mailto:${EMAIL}`}
                style={{ display: "flex", alignItems: "center", gap: "0.8rem", textDecoration: "none", minWidth: 0 }}
              >
                <span className="contact-icon-box">
                  <Mail size={16} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <div className="contact-label">Email</div>
                  <div style={{ fontSize: "0.85rem", color: "var(--fg-bright)", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {EMAIL}
                  </div>
                </div>
              </a>
              <button
                type="button"
                aria-label="Copy email address"
                onClick={() => copyValue("email", EMAIL)}
                className="icon-copy-btn"
              >
                {copiedField === "email" ? <Check size={14} style={{ color: "var(--accent-strong)" }} /> : <Copy size={14} />}
              </button>
            </div>

            <div className="surface-card" style={{ padding: "1rem 1.15rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
              <a
                href="tel:+916381981530"
                style={{ display: "flex", alignItems: "center", gap: "0.8rem", textDecoration: "none" }}
              >
                <span className="contact-icon-box">
                  <Phone size={16} />
                </span>
                <div>
                  <div className="contact-label">Phone</div>
                  <div style={{ fontSize: "0.85rem", color: "var(--fg-bright)", fontWeight: 500 }}>{PHONE}</div>
                </div>
              </a>
              <button
                type="button"
                aria-label="Copy phone number"
                onClick={() => copyValue("phone", PHONE)}
                className="icon-copy-btn"
              >
                {copiedField === "phone" ? <Check size={14} style={{ color: "var(--accent-strong)" }} /> : <Copy size={14} />}
              </button>
            </div>

            {[
              { icon: LinkedinIcon, label: "LinkedIn", value: "linkedin.com/in/keerthiprakasht", href: "https://linkedin.com/in/keerthiprakasht" },
              { icon: GithubIcon, label: "GitHub", value: "github.com/keerthiprakash18", href: "https://github.com/keerthiprakash18" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card"
                  style={{ padding: "1rem 1.15rem", display: "flex", alignItems: "center", gap: "0.8rem", textDecoration: "none" }}
                >
                  <span className="contact-icon-box">
                    <Icon size={16} />
                  </span>
                  <div>
                    <div className="contact-label">{item.label}</div>
                    <div style={{ fontSize: "0.85rem", color: "var(--accent)", fontWeight: 600 }}>{item.value}</div>
                  </div>
                </a>
              );
            })}

            <div className="surface-card" style={{ padding: "1rem 1.15rem", display: "flex", alignItems: "center", gap: "0.8rem" }}>
              <span className="contact-icon-box">
                <MapPin size={16} />
              </span>
              <div>
                <div className="contact-label">Location</div>
                <div style={{ fontSize: "0.85rem", color: "var(--fg-bright)", fontWeight: 500 }}>
                  Tamil Nadu, India · Remote Friendly
                </div>
              </div>
            </div>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ width: "100%", marginTop: "0.25rem", padding: "0.78rem 1.25rem" }}
            >
              <Download size={15} />
              <span>Download Resume (PDF)</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="surface-card"
            style={{ padding: "2rem" }}
          >
            {submitted ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "3rem 1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.9rem",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: "var(--badge-emerald-bg)",
                    border: "1px solid var(--badge-emerald-border)",
                    color: "var(--badge-emerald-fg)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <CheckCircle2 size={24} />
                </div>
                <h3 style={{ margin: 0, fontSize: "1.2rem", color: "var(--fg-bright)" }}>
                  Email draft ready!
                </h3>
                <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--fg-secondary)", maxWidth: "360px" }}>
                  Your mail client was triggered with your message. You can also copy{" "}
                  <strong style={{ color: "var(--fg-bright)" }}>{EMAIL}</strong> directly.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", justifyContent: "center", marginTop: "0.4rem" }}>
                  <button
                    type="button"
                    onClick={() => copyValue("draft", lastDraft)}
                    className="btn-primary"
                  >
                    {copiedField === "draft" ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedField === "draft" ? "Message Copied" : "Copy Message"}</span>
                  </button>
                  <button type="button" onClick={() => setSubmitted(false)} className="btn-secondary">
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}>
                <div className="form-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label htmlFor="contact-name" className="field-label">Name</label>
                    <input id="contact-name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" className="form-field" />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="field-label">Email</label>
                    <input id="contact-email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@company.com" className="form-field" />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="field-label">Topic</label>
                  <select id="contact-subject" name="subject" value={form.subject} onChange={handleChange} className="form-field">
                    <option value="">Select a topic...</option>
                    <option value="Job Opportunity — Data Analyst">Job Opportunity — Data Analyst</option>
                    <option value="Job Opportunity — Business Analyst">Job Opportunity — Business Analyst</option>
                    <option value="Job Opportunity — BI Analyst">Job Opportunity — BI Analyst</option>
                    <option value="Internship Opportunity">Internship Opportunity</option>
                    <option value="Project Collaboration">Project Collaboration</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="field-label">Message</label>
                  <textarea id="contact-message" name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Share a quick note about the role, team, or project..." className="form-field" style={{ resize: "vertical" }} />
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
                  <button type="submit" className="btn-accent" style={{ padding: "0.72rem 1.65rem" }}>
                    <Send size={14} />
                    <span>Open Email Draft</span>
                  </button>
                  <span style={{ fontSize: "0.74rem", color: "var(--fg-muted)" }}>
                    Replies within 24–48 hours
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-icon-box {
          width: 34px;
          height: 34px;
          border-radius: 9px;
          background: var(--accent-soft);
          border: 1px solid var(--accent-border);
          color: var(--accent);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .contact-label {
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--fg-muted);
          font-family: var(--font-mono), monospace;
        }
        .field-label {
          display: block;
          font-size: 0.78rem;
          font-weight: 500;
          color: var(--fg-secondary);
          margin-bottom: 0.4rem;
        }
        .icon-copy-btn {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          border: 1px solid var(--border-subtle);
          background: var(--bg-surface-soft);
          color: var(--fg-secondary);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
        }
        .icon-copy-btn:hover {
          background: var(--bg-surface-strong);
          color: var(--fg-bright);
        }
        @media (max-width: 860px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 520px) {
          .form-two-col {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
