"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Data Lab", href: "#datalab", id: "datalab" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const openPalette = () => {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }));
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: "70px",
        display: "flex",
        alignItems: "center",
        transition: "background-color 0.25s ease, border-color 0.25s ease",
        backgroundColor: scrolled ? "var(--bg-header)" : "transparent",
        backdropFilter: scrolled ? "blur(20px) saturate(160%)" : "blur(6px)",
        WebkitBackdropFilter: scrolled ? "blur(20px) saturate(160%)" : "blur(6px)",
        borderBottom: scrolled ? "1px solid var(--border-subtle)" : "1px solid transparent",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        {/* Monogram Brand */}
        <a
          href="#hero"
          aria-label="Keerthi Prakash T — Back to top"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.6rem",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <span
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "9px",
              background: "linear-gradient(145deg, #0f766e, #14b8a6)",
              border: "1px solid rgba(255,255,255,0.22)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.78rem",
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "-0.04em",
              boxShadow: "0 4px 16px -4px rgba(20, 184, 166, 0.45)",
            }}
          >
            KP
          </span>
          <span
            style={{
              fontSize: "0.9rem",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "var(--fg-bright)",
            }}
          >
            Keerthi<span style={{ color: "var(--fg-muted)", fontWeight: 500 }}> / portfolio</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="nav-desktop"
          style={{ display: "flex", alignItems: "center", gap: "0.2rem" }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                style={{
                  position: "relative",
                  padding: "0.42rem 0.78rem",
                  borderRadius: "999px",
                  fontSize: "0.825rem",
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? "var(--fg-bright)" : "var(--fg-secondary)",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "999px",
                      background: "var(--bg-surface-strong)",
                      border: "1px solid var(--border-subtle)",
                      zIndex: -1,
                    }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }}>
          <button
            type="button"
            onClick={openPalette}
            className="nav-desktop"
            aria-label="Open command palette"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              padding: "0.38rem 0.68rem",
              borderRadius: "999px",
              background: "var(--bg-surface-soft)",
              border: "1px solid var(--border-subtle)",
              color: "var(--fg-secondary)",
              fontSize: "0.75rem",
              cursor: "pointer",
            }}
          >
            <Search size={13} />
            <kbd
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.68rem",
                padding: "0.08rem 0.35rem",
                borderRadius: "4px",
                background: "var(--bg-surface-strong)",
                color: "var(--fg-bright)",
              }}
            >
              ⌘K
            </kbd>
          </button>

          {/* Theme Toggle (Light / Dark) */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            style={{
              width: "35px",
              height: "35px",
              borderRadius: "999px",
              background: "var(--bg-surface-soft)",
              border: "1px solid var(--border-default)",
              color: "var(--fg-bright)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "background-color 0.2s ease, border-color 0.2s ease, transform 0.15s ease",
            }}
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ padding: "0.44rem 0.95rem", fontSize: "0.8rem" }}
          >
            <span>Resume</span>
            <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="nav-mobile-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            style={{
              display: "none",
              width: "36px",
              height: "36px",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "10px",
              background: "var(--bg-surface-soft)",
              border: "1px solid var(--border-default)",
              color: "var(--fg-bright)",
              cursor: "pointer",
            }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            style={{
              position: "fixed",
              top: "70px",
              left: 0,
              right: 0,
              background: "var(--bg-drawer)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              borderBottom: "1px solid var(--border-default)",
              padding: "1rem 1.25rem 1.25rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.25rem",
              zIndex: 99,
            }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: "0.7rem 0.85rem",
                  borderRadius: "10px",
                  fontSize: "0.95rem",
                  fontWeight: activeId === item.id ? 600 : 500,
                  color: activeId === item.id ? "var(--accent)" : "var(--fg-primary)",
                  background: activeId === item.id ? "var(--accent-soft)" : "transparent",
                  textDecoration: "none",
                }}
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 920px) {
          .nav-desktop {
            display: none !important;
          }
          .nav-mobile-toggle {
            display: inline-flex !important;
          }
        }
      `}</style>
    </header>
  );
}
