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
  Moon,
  Receipt,
  Search,
  ShieldCheck,
  Sun,
  Trophy,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { useTheme } from "./ThemeProvider";

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Navigate" | "Projects" | "Connect" | "Preferences";
  icon: ComponentType<{ size?: number; className?: string }>;
  run: () => void;
}

export default function CommandPalette() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const items = useMemo<CommandItem[]>(
    () => [
      {
        id: "theme",
        title: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        subtitle: "Toggle warm paper light or charcoal dark theme",
        category: "Preferences",
        icon: theme === "dark" ? Sun : Moon,
        run: () => {
          toggleTheme();
          setOpen(false);
        },
      },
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
        subtitle: "Download latest single-page ATS resume",
        category: "Navigate",
        icon: FileText,
        run: () => {
          window.open("/resume.pdf", "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "fcarena",
        title: "FC Arena (Live · 200+ Players)",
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
        id: "ijfmr",
        title: "IJFMR Published Research Paper",
        subtitle: "Smart Daily Report Automation System Using AI (ID: 72819)",
        category: "Projects",
        icon: FileText,
        run: () => {
          window.open(
            "https://www.ijfmr.com/research-paper.php?id=72819",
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
    [theme, toggleTheme]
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
              background: "var(--scrim)",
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
                background: "var(--bg-elevated)",
                border: "1px solid var(--border-default)",
                boxShadow: "var(--shadow-lg)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.7rem",
                  padding: "0.85rem 1.1rem",
                  borderBottom: "1px solid var(--border-subtle)",
                }}
              >
                <Search size={16} style={{ color: "var(--accent)", flexShrink: 0 }} />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelected(0);
                  }}
                  placeholder="Jump to a project, theme, section, or link..."
                  style={{
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    color: "var(--fg-bright)",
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
                    background: "var(--bg-surface-soft)",
                    color: "var(--fg-secondary)",
                  }}
                >
                  ESC
                </kbd>
              </div>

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
                          background: active ? "var(--accent-soft)" : "transparent",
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
                              background: active ? "var(--accent-soft)" : "var(--bg-surface-soft)",
                              color: active ? "var(--accent)" : "var(--fg-secondary)",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            <Icon size={15} />
                          </span>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--fg-bright)" }}>
                              {item.title}
                            </div>
                            <div style={{ fontSize: "0.73rem", color: "var(--fg-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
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

              <div
                style={{
                  padding: "0.55rem 1rem",
                  borderTop: "1px solid var(--border-subtle)",
                  background: "var(--bg-surface-soft)",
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
              background: "var(--bg-card-solid)",
              border: "1px solid var(--accent-border)",
              color: "var(--accent)",
              fontSize: "0.8rem",
              fontWeight: 600,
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
