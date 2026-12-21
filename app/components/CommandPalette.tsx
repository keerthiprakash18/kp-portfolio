"use client";

import { useEffect, useMemo, useState, type ComponentType } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Check,
  Cpu,
  Database,
  FileText,
  Mail,
  Receipt,
  Search,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Navigate" | "Projects" | "Connect";
  icon: ComponentType<{ size?: number; className?: string }>;
  run: () => void;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const items = useMemo<CommandItem[]>(
    () => [
      {
        id: "datalab",
        title: "Open SQL Data Studio",
        subtitle: "Interactive queries, charts & CSV export",
        category: "Navigate",
        icon: Database,
        run: () => {
          window.location.hash = "#datalab";
          setOpen(false);
        },
      },
      {
        id: "resume",
        title: "Open Resume PDF",
        subtitle: "Download latest single-page resume",
        category: "Navigate",
        icon: FileText,
        run: () => {
          window.open("/resume.pdf", "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "fcarena",
        title: "FC Arena (Live)",
        subtitle: "fcarena.in — Football esports tournament platform",
        category: "Projects",
        icon: Trophy,
        run: () => {
          window.open("https://fcarena.in", "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "matchmind",
        title: "MatchMind Hybrid (Live)",
        subtitle: "matchmind-hybrid.vercel.app — Firebase Hybrid AI",
        category: "Projects",
        icon: Cpu,
        run: () => {
          window.open("https://matchmind-hybrid.vercel.app", "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "expense",
        title: "Smart Expense Tracker V3 (Live)",
        subtitle: "smart-expense-tracker-v3.vercel.app — Receipt OCR",
        category: "Projects",
        icon: Receipt,
        run: () => {
          window.open("https://smart-expense-tracker-v3.vercel.app", "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "fairflow",
        title: "FairFlow AI (GitHub)",
        subtitle: "PayPal AI Hackathon 2026 submission",
        category: "Projects",
        icon: ShieldCheck,
        run: () => {
          window.open("https://github.com/keerthiprakash18/fairflow-ai", "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "shopping",
        title: "Customer Shopping Behaviour Analysis",
        subtitle: "Python, SQL & Power BI analytics pipeline",
        category: "Projects",
        icon: BarChart3,
        run: () => {
          window.open(
            "https://github.com/keerthiprakash18/customer_shopping_behaviour_analysis",
            "_blank",
            "noopener,noreferrer"
          );
          setOpen(false);
        },
      },
      {
        id: "github",
        title: "GitHub Profile",
        subtitle: "github.com/keerthiprakash18",
        category: "Connect",
        icon: GithubIcon,
        run: () => {
          window.open("https://github.com/keerthiprakash18", "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "linkedin",
        title: "LinkedIn Profile",
        subtitle: "linkedin.com/in/keerthiprakasht",
        category: "Connect",
        icon: LinkedinIcon,
        run: () => {
          window.open("https://linkedin.com/in/keerthiprakasht", "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "email",
        title: "Copy Email Address",
        subtitle: "keerthiprakash.kp33@gmail.com",
        category: "Connect",
        icon: Mail,
        run: async () => {
          try {
            await navigator.clipboard.writeText("keerthiprakash.kp33@gmail.com");
          } catch {
            // ignore
          }
          setOpen(false);
          setToast("Email copied to clipboard");
          window.setTimeout(() => setToast(null), 2200);
        },
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.title.toLowerCase().includes(q) ||
        it.subtitle.toLowerCase().includes(q) ||
        it.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSelected(0);
        setOpen((prev) => !prev);
        return;
      }
      if (!open) return;

      if (e.key === "Escape") {
        setOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selected]) {
        e.preventDefault();
        filtered[selected].run();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, filtered, selected]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 900,
              background: "rgba(3, 6, 12, 0.72)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "center",
              padding: "13vh 1rem 1rem",
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Quick command palette"
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -6 }}
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: "560px",
                borderRadius: "16px",
                background: "#0b1019",
                border: "1px solid var(--border-default)",
                boxShadow: "var(--shadow-lg)",
                overflow: "hidden",
              }}
            >
              {/* Search Bar */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.7rem",
                  padding: "0.85rem 1.1rem",
                  borderBottom: "1px solid var(--border-subtle)",
                }}
              >
                <Search size={16} style={{ color: "#38bdf8", flexShrink: 0 }} />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelected(0);
                  }}
                  placeholder="Jump to a project, section, or link..."
                  style={{
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    color: "#f8fafc",
                    fontSize: "0.92rem",
                    fontFamily: "inherit",
                  }}
                />
                <kbd
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.66rem",
                    padding: "0.18rem 0.45rem",
                    borderRadius: "5px",
                    background: "rgba(255,255,255,0.06)",
                    color: "var(--fg-secondary)",
                  }}
                >
                  ESC
                </kbd>
              </div>

              {/* Items */}
              <div style={{ maxHeight: "340px", overflowY: "auto", padding: "0.45rem" }}>
                {filtered.length === 0 ? (
                  <div style={{ padding: "2rem", textAlign: "center", fontSize: "0.85rem", color: "var(--fg-muted)" }}>
                    No matching commands found.
                  </div>
                ) : (
                  filtered.map((item, idx) => {
                    const Icon = item.icon;
                    const active = idx === selected;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={item.run}
                        onMouseEnter={() => setSelected(idx)}
                        style={{
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "0.75rem",
                          padding: "0.65rem 0.8rem",
                          borderRadius: "10px",
                          border: "none",
                          background: active ? "rgba(56, 189, 248, 0.14)" : "transparent",
                          cursor: "pointer",
                          textAlign: "left",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", minWidth: 0 }}>
                          <span
                            style={{
                              width: "30px",
                              height: "30px",
                              borderRadius: "8px",
                              background: active ? "rgba(56, 189, 248, 0.2)" : "rgba(255,255,255,0.05)",
                              color: active ? "#7dd3fc" : "var(--fg-secondary)",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            <Icon size={15} />
                          </span>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "#f8fafc" }}>
                              {item.title}
                            </div>
                            <div
                              style={{
                                fontSize: "0.73rem",
                                color: "var(--fg-muted)",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {item.subtitle}
                            </div>
                          </div>
                        </div>
                        <span style={{ fontSize: "0.66rem", color: "var(--fg-muted)", flexShrink: 0 }}>
                          {item.category}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Footer */}
              <div
                style={{
                  padding: "0.55rem 1rem",
                  borderTop: "1px solid var(--border-subtle)",
                  background: "rgba(0,0,0,0.3)",
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.7rem",
                  color: "var(--fg-muted)",
                }}
              >
                <span>↑ ↓ navigate · ↵ select</span>
                <span>Ctrl / ⌘ + K to toggle</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Copy Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            style={{
              position: "fixed",
              bottom: "1.75rem",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 950,
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              padding: "0.55rem 1rem",
              borderRadius: "999px",
              background: "#0d131e",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              color: "#6ee7b7",
              fontSize: "0.8rem",
              fontWeight: 500,
              boxShadow: "var(--shadow-md)",
            }}
          >
            <Check size={14} />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
