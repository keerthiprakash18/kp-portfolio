"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const EMAIL = "keerthiprakash.kp33@gmail.com";
const PHONE = "+91 63819 81530";
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", honey: "" });
  const [submitState, setSubmitState] = useState<"idle" | "sending" | "sent" | "activation" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [lastDraft, setLastDraft] = useState("");
  const [lastMailto, setLastMailto] = useState(`mailto:${EMAIL}`);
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitState === "sending") return;

    const topicText = form.subject || "Portfolio Inquiry";
    const bodyText = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`;
    const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(topicText)}&body=${encodeURIComponent(bodyText)}`;
    setLastDraft(`Subject: ${topicText}\n\n${bodyText}`);
    setLastMailto(mailtoHref);
    setErrorMessage("");

    // Honeypot check — silently skip spam bot fills
    if (form.honey.trim().length > 0) {
      setSubmitState("sent");
      setForm({ name: "", email: "", subject: "", message: "", honey: "" });
      return;
    }

    setSubmitState("sending");
    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          topic: topicText,
          message: form.message.trim(),
          _subject: `Portfolio Contact: ${topicText} — ${form.name.trim()}`,
          _template: "table",
          _honey: "",
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: string | boolean;
        message?: string;
      };
      const isOk = data.success === true || data.success === "true";

      if (response.ok && isOk) {
        setSubmitState("sent");
        setForm({ name: "", email: "", subject: "", message: "", honey: "" });
        return;
      }

      if (typeof data.message === "string" && /activat/i.test(data.message)) {
        setSubmitState("activation");
        setErrorMessage(data.message);
        return;
      }

      setSubmitState("error");
      setErrorMessage(
        data.message || "Could not deliver right now. Please use the email app or copy your message below."
      );
    } catch {
      setSubmitState("error");
      setErrorMessage("Network error while sending. Please use the email app or copy your message below.");
    }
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
            {submitState === "sent" ? (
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
                  Message sent successfully
                </h3>
                <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--fg-secondary)", maxWidth: "380px" }}>
                  Thanks for reaching out — your note was sent directly to{" "}
                  <strong style={{ color: "var(--fg-bright)" }}>{EMAIL}</strong>. I&rsquo;ll reply within 24–48 hours.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", justifyContent: "center", marginTop: "0.4rem" }}>
                  <button
                    type="button"
                    onClick={() => copyValue("draft", lastDraft)}
                    className="btn-secondary"
                  >
                    {copiedField === "draft" ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedField === "draft" ? "Copied" : "Copy Message"}</span>
                  </button>
                  <button type="button" onClick={() => setSubmitState("idle")} className="btn-primary">
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}>
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="honey"
                  value={form.honey}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: "absolute", left: "-9999px", opacity: 0, pointerEvents: "none" }}
                />

                {(submitState === "activation" || submitState === "error") && (
                  <div
                    role="alert"
                    style={{
                      padding: "0.9rem 1rem",
                      borderRadius: "10px",
                      background: submitState === "activation" ? "var(--badge-amber-bg)" : "var(--badge-rose-bg)",
                      border: `1px solid ${submitState === "activation" ? "var(--badge-amber-border)" : "var(--badge-rose-border)"}`,
                      color: submitState === "activation" ? "var(--badge-amber-fg)" : "var(--badge-rose-fg)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.6rem",
                      fontSize: "0.82rem",
                      lineHeight: 1.5,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "0.55rem" }}>
                      <AlertCircle size={16} style={{ flexShrink: 0, marginTop: "2px" }} />
                      <div>
                        <strong style={{ display: "block", marginBottom: "0.15rem" }}>
                          {submitState === "activation"
                            ? "One-time inbox activation pending"
                            : "Direct send didn't go through"}
                        </strong>
                        <span>{errorMessage}</span>
                      </div>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                      <a
                        href={lastMailto}
                        className="btn-secondary"
                        style={{ padding: "0.4rem 0.85rem", fontSize: "0.75rem" }}
                      >
                        <ExternalLink size={12} />
                        <span>Open Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => copyValue("draft", lastDraft)}
                        className="btn-secondary"
                        style={{ padding: "0.4rem 0.85rem", fontSize: "0.75rem" }}
                      >
                        {copiedField === "draft" ? <Check size={12} /> : <Copy size={12} />}
                        <span>{copiedField === "draft" ? "Copied" : "Copy Message"}</span>
                      </button>
                    </div>
                  </div>
                )}

                <div className="form-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label htmlFor="contact-name" className="field-label">Name</label>
                    <input id="contact-name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" className="form-field" disabled={submitState === "sending"} />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="field-label">Email</label>
                    <input id="contact-email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@company.com" className="form-field" disabled={submitState === "sending"} />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="field-label">Topic</label>
                  <select id="contact-subject" name="subject" value={form.subject} onChange={handleChange} className="form-field" disabled={submitState === "sending"}>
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
                  <textarea id="contact-message" name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Share a quick note about the role, team, or project..." className="form-field" style={{ resize: "vertical" }} disabled={submitState === "sending"} />
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
                  <button
                    type="submit"
                    disabled={submitState === "sending"}
                    className="btn-accent"
                    style={{
                      padding: "0.72rem 1.65rem",
                      opacity: submitState === "sending" ? 0.75 : 1,
                      cursor: submitState === "sending" ? "wait" : "pointer",
                    }}
                  >
                    {submitState === "sending" ? (
                      <>
                        <Loader2 size={14} className="spin-icon" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                  <span style={{ fontSize: "0.74rem", color: "var(--fg-muted)" }}>
                    Direct inbox delivery · Replies within 24–48h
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
        .spin-icon {
          animation: contact-spin 0.8s linear infinite;
        }
        @keyframes contact-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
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
