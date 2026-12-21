"use client";

import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BarChart2,
  Check,
  Columns2,
  Copy,
  Download,
  Lightbulb,
  Play,
  Table2,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";

type ViewMode = "split" | "table" | "chart";

interface QueryDef {
  id: string;
  label: string;
  sql: string;
  latency: string;
  columns: { key: string; label: string; align?: "left" | "right" }[];
  rows: Record<string, string | number>[];
  chartData: { name: string; value: number; secondary?: number; status?: string }[];
  chartLabel: string;
  secondaryLabel?: string;
  insight: string;
}

const QUERIES: QueryDef[] = [
  {
    id: "top_categories",
    label: "Category Share",
    sql: `-- Monthly spending breakdown with % share
SELECT
  category,
  COUNT(*) AS txns,
  SUM(amount) AS spent,
  ROUND(
    SUM(amount) * 100.0
    / SUM(SUM(amount)) OVER (), 1
  ) AS pct_share
FROM expenses
WHERE month = 'Oct 2026'
GROUP BY category
ORDER BY spent DESC
LIMIT 5;`,
    latency: "11.4 ms",
    columns: [
      { key: "category", label: "Category", align: "left" },
      { key: "txns", label: "Txns", align: "right" },
      { key: "spent", label: "Spent (₹)", align: "right" },
      { key: "pct_share", label: "Share %", align: "right" },
    ],
    rows: [
      { category: "Food & Dining", txns: 42, spent: 18450, pct_share: 34.6 },
      { category: "Transport", txns: 28, spent: 12300, pct_share: 23.1 },
      { category: "Shopping", txns: 15, spent: 9800, pct_share: 18.4 },
      { category: "Utilities", txns: 6, spent: 7200, pct_share: 13.5 },
      { category: "Entertainment", txns: 11, spent: 5600, pct_share: 10.5 },
    ],
    chartData: [
      { name: "Food", value: 18450 },
      { name: "Transit", value: 12300 },
      { name: "Shop", value: 9800 },
      { name: "Util", value: 7200 },
      { name: "Fun", value: 5600 },
    ],
    chartLabel: "Spend (₹)",
    insight:
      "Food & Dining represents 34.6% of the top-5 monthly spend (₹18,450 across 42 transactions). Introducing a ₹15,000 dining cap could trim discretionary outflow by ~₹3,450/month.",
  },
  {
    id: "cash_flow",
    label: "6-Month Cash Flow",
    sql: `-- Rolling 6-month income vs outflow
SELECT
  TO_CHAR(txn_date, 'Mon YY') AS month,
  SUM(CASE WHEN type = 'IN' THEN amount ELSE 0 END) AS inflow,
  SUM(CASE WHEN type = 'OUT' THEN amount ELSE 0 END) AS outflow,
  SUM(CASE WHEN type = 'IN' THEN amount ELSE -amount END) AS net
FROM transactions
WHERE txn_date >= DATE '2026-05-01'
GROUP BY DATE_TRUNC('month', txn_date), month
ORDER BY DATE_TRUNC('month', txn_date);`,
    latency: "16.8 ms",
    columns: [
      { key: "month", label: "Month", align: "left" },
      { key: "inflow", label: "Inflow (₹)", align: "right" },
      { key: "outflow", label: "Outflow (₹)", align: "right" },
      { key: "net", label: "Net (₹)", align: "right" },
    ],
    rows: [
      { month: "May 26", inflow: 65000, outflow: 48200, net: 16800 },
      { month: "Jun 26", inflow: 65000, outflow: 52100, net: 12900 },
      { month: "Jul 26", inflow: 72000, outflow: 55400, net: 16600 },
      { month: "Aug 26", inflow: 65000, outflow: 61200, net: 3800 },
      { month: "Sep 26", inflow: 68000, outflow: 49800, net: 18200 },
      { month: "Oct 26", inflow: 65000, outflow: 74900, net: -9900 },
    ],
    chartData: [
      { name: "May", value: 65000, secondary: 48200 },
      { name: "Jun", value: 65000, secondary: 52100 },
      { name: "Jul", value: 72000, secondary: 55400 },
      { name: "Aug", value: 65000, secondary: 61200 },
      { name: "Sep", value: 68000, secondary: 49800 },
      { name: "Oct", value: 65000, secondary: 74900 },
    ],
    chartLabel: "Inflow (₹)",
    secondaryLabel: "Outflow (₹)",
    insight:
      "October 2026 shows the only net deficit (-₹9,900) in the 6-month window, driven by a ₹25.1K outflow spike over September. Average monthly surplus sits at ₹9,733.",
  },
  {
    id: "budget_variance",
    label: "Budget vs Actual",
    sql: `-- Budget overrun detection with risk tier
SELECT
  b.category,
  b.budget_amt AS budget,
  COALESCE(SUM(e.amount), 0) AS actual,
  ROUND(COALESCE(SUM(e.amount), 0) * 100.0
    / NULLIF(b.budget_amt, 0), 0) AS util_pct,
  CASE
    WHEN COALESCE(SUM(e.amount), 0) > b.budget_amt
      THEN 'OVER'
    WHEN COALESCE(SUM(e.amount), 0) >= b.budget_amt * 0.9
      THEN 'NEAR'
    ELSE 'OK'
  END AS status
FROM budgets b
LEFT JOIN expenses e
  ON e.category = b.category
GROUP BY b.category, b.budget_amt
ORDER BY util_pct DESC;`,
    latency: "14.2 ms",
    columns: [
      { key: "category", label: "Category", align: "left" },
      { key: "budget", label: "Budget", align: "right" },
      { key: "actual", label: "Actual", align: "right" },
      { key: "util_pct", label: "Util %", align: "right" },
      { key: "status", label: "Status", align: "right" },
    ],
    rows: [
      { category: "Food", budget: 15000, actual: 18450, util_pct: 123, status: "OVER" },
      { category: "Shopping", budget: 8000, actual: 9800, util_pct: 123, status: "OVER" },
      { category: "Fun", budget: 5000, actual: 5600, util_pct: 112, status: "OVER" },
      { category: "Transport", budget: 14000, actual: 12300, util_pct: 88, status: "NEAR" },
      { category: "Health", budget: 5000, actual: 4200, util_pct: 84, status: "OK" },
    ],
    chartData: [
      { name: "Food", value: 123, status: "OVER" },
      { name: "Shop", value: 123, status: "OVER" },
      { name: "Fun", value: 112, status: "OVER" },
      { name: "Transit", value: 88, status: "NEAR" },
      { name: "Health", value: 84, status: "OK" },
    ],
    chartLabel: "Utilization %",
    insight:
      "Three categories exceeded their monthly caps (Food, Shopping, Fun) for a combined overrun of ₹5,850. Setting automated threshold alerts at 90% utilization flags drift before month-end.",
  },
];

const SQL_KEYWORDS = new Set([
  "SELECT", "FROM", "WHERE", "GROUP", "BY", "ORDER", "LIMIT", "AS",
  "LEFT", "JOIN", "ON", "AND", "OR", "CASE", "WHEN", "THEN", "ELSE",
  "END", "DESC", "ASC", "DATE",
]);

const SQL_FUNCTIONS = new Set([
  "COUNT", "SUM", "ROUND", "OVER", "TO_CHAR", "DATE_TRUNC", "COALESCE", "NULLIF",
]);

function highlightSqlLine(line: string, lineIdx: number): ReactNode {
  if (line.trim().startsWith("--")) {
    return (
      <span key={lineIdx} style={{ color: "#64748b", fontStyle: "italic" }}>
        {line}
      </span>
    );
  }
  const tokens = line.split(/(\s+|'[^']*'|[(),;.*\/\-+=<>]+)/g);
  return (
    <span key={lineIdx}>
      {tokens.map((tok, i) => {
        if (!tok) return null;
        if (tok.startsWith("'") && tok.endsWith("'")) {
          return (
            <span key={i} style={{ color: "#6ee7b7" }}>
              {tok}
            </span>
          );
        }
        const upper = tok.toUpperCase();
        if (SQL_KEYWORDS.has(upper)) {
          return (
            <span key={i} style={{ color: "#5eead4", fontWeight: 600 }}>
              {tok}
            </span>
          );
        }
        if (SQL_FUNCTIONS.has(upper)) {
          return (
            <span key={i} style={{ color: "#cbd5e1", fontWeight: 500 }}>
              {tok}
            </span>
          );
        }
        if (/^\d+(\.\d+)?$/.test(tok)) {
          return (
            <span key={i} style={{ color: "#fcd34d" }}>
              {tok}
            </span>
          );
        }
        return (
          <span key={i} style={{ color: "#e5e7eb" }}>
            {tok}
          </span>
        );
      })}
    </span>
  );
}

function escapeCsvCell(val: string | number): string {
  const str = String(val);
  const formulaSafe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  if (formulaSafe.includes(",") || formulaSafe.includes('"') || formulaSafe.includes("\n")) {
    return `"${formulaSafe.replace(/"/g, '""')}"`;
  }
  return formulaSafe;
}

export default function DataLabSection() {
  const { theme } = useTheme();
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  const q = QUERIES[activeIdx];
  const isLight = theme === "light";

  const handleRun = () => {
    setRunning(true);
    window.setTimeout(() => setRunning(false), 380);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(q.sql);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleExportCsv = () => {
    const header = q.columns.map((c) => escapeCsvCell(c.key)).join(",");
    const body = q.rows
      .map((row) => q.columns.map((c) => escapeCsvCell(row[c.key])).join(","))
      .join("\n");
    const blob = new Blob([`${header}\n${body}`], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${q.id}_demo.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const barColorForStatus = (status?: string) => {
    if (status === "OVER") return isLight ? "#be123c" : "#f43f5e";
    if (status === "NEAR") return isLight ? "#b45309" : "#f59e0b";
    if (status === "OK") return isLight ? "#047857" : "#10b981";
    return isLight ? "#0f766e" : "#14b8a6";
  };

  return (
    <section id="datalab" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: "2.25rem" }}
        >
          <div className="section-eyebrow">04 / Data Studio</div>
          <h2 className="section-title">
            SQL <span className="text-accent-gradient">Data Lab</span>
          </h2>
          <p className="section-subtitle">
            Explore PostgreSQL-style queries paired with interactive charts, executive insights,
            Copy SQL, and formula-safe CSV export. Simulated client-side dataset.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{
            borderRadius: "18px",
            background: "var(--bg-card-solid)",
            border: "1px solid var(--border-default)",
            boxShadow: "var(--shadow-lg)",
            overflow: "hidden",
          }}
        >
          {/* Toolbar */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.75rem",
              padding: "0.8rem 1.15rem",
              background: "var(--bg-surface-soft)",
              borderBottom: "1px solid var(--border-subtle)",
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
              {QUERIES.map((item, idx) => {
                const active = activeIdx === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    style={{
                      padding: "0.38rem 0.78rem",
                      borderRadius: "8px",
                      border: active
                        ? "1px solid var(--accent-border)"
                        : "1px solid transparent",
                      background: active ? "var(--accent-soft)" : "transparent",
                      color: active ? "var(--accent)" : "var(--fg-secondary)",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.15s ease",
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.45rem" }}>
              <button type="button" onClick={handleCopy} className="studio-btn">
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? "Copied" : "Copy SQL"}</span>
              </button>
              <button type="button" onClick={handleExportCsv} className="studio-btn">
                <Download size={13} />
                <span>CSV</span>
              </button>
              <button
                type="button"
                onClick={handleRun}
                disabled={running}
                className="btn-accent"
                style={{ padding: "0.42rem 0.95rem", fontSize: "0.78rem" }}
              >
                <Play size={12} fill="currentColor" />
                <span>{running ? "Running..." : "Run Query"}</span>
              </button>
            </div>
          </div>

          {/* Split Workspace */}
          <div
            className="studio-workspace"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 0.92fr) minmax(0, 1.08fr)",
            }}
          >
            {/* Dark Terminal SQL Editor (Always crisp high-contrast dark in both themes) */}
            <div
              style={{
                padding: "1.25rem",
                background: "#0a0f14",
                borderRight: "1px solid var(--border-subtle)",
                minWidth: 0,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.68rem",
                  color: "#64748b",
                  marginBottom: "0.85rem",
                }}
              >
                <span>analytics.sql · PostgreSQL 16</span>
                <span style={{ color: "#34d399" }}>● READY</span>
              </div>
              <pre
                style={{
                  margin: 0,
                  overflowX: "auto",
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.78rem",
                  lineHeight: 1.72,
                  color: "#e2e8f0",
                }}
              >
                {q.sql.split("\n").map((line, i) => (
                  <div key={i} style={{ display: "flex", gap: "0.9rem" }}>
                    <span
                      style={{
                        color: "#475569",
                        userSelect: "none",
                        minWidth: "18px",
                        textAlign: "right",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {i + 1}
                    </span>
                    <span style={{ whiteSpace: "pre" }}>{highlightSqlLine(line, i)}</span>
                  </div>
                ))}
              </pre>
            </div>

            {/* Results Pane (Theme-aware!) */}
            <div
              style={{
                padding: "1.25rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                minWidth: 0,
                background: "var(--bg-card-solid)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.5rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.9rem",
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.7rem",
                    color: "var(--fg-muted)",
                  }}
                >
                  <span>
                    <strong style={{ color: "var(--accent-strong)" }}>{q.rows.length}</strong> rows
                  </span>
                  <span>
                    <strong style={{ color: "var(--accent)" }}>{q.latency}</strong> simulated
                  </span>
                </div>

                <div
                  style={{
                    display: "inline-flex",
                    gap: "2px",
                    padding: "2px",
                    borderRadius: "7px",
                    background: "var(--bg-surface-soft)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  {(
                    [
                      { id: "split", icon: Columns2, label: "Both" },
                      { id: "table", icon: Table2, label: "Table" },
                      { id: "chart", icon: BarChart2, label: "Chart" },
                    ] as const
                  ).map((m) => {
                    const Icon = m.icon;
                    const active = viewMode === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setViewMode(m.id)}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.3rem",
                          padding: "0.24rem 0.55rem",
                          borderRadius: "5px",
                          border: "none",
                          fontSize: "0.7rem",
                          fontWeight: 600,
                          cursor: "pointer",
                          background: active ? "var(--bg-surface-strong)" : "transparent",
                          color: active ? "var(--fg-bright)" : "var(--fg-muted)",
                        }}
                      >
                        <Icon size={12} />
                        <span>{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {running ? (
                <div
                  style={{
                    height: "240px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.65rem",
                    color: "var(--fg-muted)",
                    fontSize: "0.8rem",
                  }}
                >
                  <span
                    style={{
                      width: "24px",
                      height: "24px",
                      borderRadius: "50%",
                      border: "2.5px solid var(--accent-soft)",
                      borderTopColor: "var(--accent)",
                      animation: "spin-loader 0.7s linear infinite",
                    }}
                  />
                  Executing query against sample dataset...
                </div>
              ) : (
                <>
                  {/* Desktop Table */}
                  {(viewMode === "split" || viewMode === "table") && (
                    <>
                      <div
                        className="studio-table-desktop"
                        style={{
                          width: "100%",
                          overflowX: "auto",
                          borderRadius: "10px",
                          border: "1px solid var(--border-subtle)",
                          background: "var(--bg-surface-soft)",
                        }}
                      >
                        <table
                          className="tabular-nums"
                          style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            fontFamily: "var(--font-mono), monospace",
                            fontSize: "0.74rem",
                          }}
                        >
                          <thead>
                            <tr>
                              {q.columns.map((col) => (
                                <th
                                  key={col.key}
                                  style={{
                                    textAlign: col.align || "left",
                                    padding: "0.58rem 0.72rem",
                                    color: "var(--accent)",
                                    fontWeight: 600,
                                    fontSize: "0.67rem",
                                    letterSpacing: "0.04em",
                                    textTransform: "uppercase",
                                    borderBottom: "1px solid var(--border-subtle)",
                                    whiteSpace: "nowrap",
                                  }}
                                >
                                  {col.label}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {q.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                style={{
                                  background:
                                    rIdx % 2 === 1 ? "var(--bg-surface-soft)" : "transparent",
                                }}
                              >
                                {q.columns.map((col) => {
                                  const val = row[col.key];
                                  const isStatus = col.key === "status";
                                  const isNet = col.key === "net" && typeof val === "number";
                                  return (
                                    <td
                                      key={col.key}
                                      style={{
                                        textAlign: col.align || "left",
                                        padding: "0.52rem 0.72rem",
                                        whiteSpace: "nowrap",
                                        borderBottom:
                                          rIdx === q.rows.length - 1
                                            ? "none"
                                            : "1px solid var(--border-subtle)",
                                        color: isNet
                                          ? val < 0
                                            ? isLight ? "#be123c" : "#fda4af"
                                            : isLight ? "#047857" : "#6ee7b7"
                                          : "var(--fg-bright)",
                                      }}
                                    >
                                      {isStatus ? (
                                        <span
                                          className={`badge ${
                                            val === "OVER"
                                              ? "badge-rose"
                                              : val === "NEAR"
                                              ? "badge-amber"
                                              : "badge-emerald"
                                          }`}
                                          style={{ fontSize: "0.64rem", padding: "0.14rem 0.45rem" }}
                                        >
                                          {val}
                                        </span>
                                      ) : typeof val === "number" ? (
                                        val.toLocaleString("en-IN")
                                      ) : (
                                        val
                                      )}
                                    </td>
                                  );
                                })}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Mobile Zero-Scroll Compact Cards (< 640px) */}
                      <div className="studio-cards-mobile" style={{ display: "none", flexDirection: "column", gap: "0.5rem" }}>
                        {q.rows.map((row, rIdx) => {
                          const primaryCol = q.columns[0];
                          const restCols = q.columns.slice(1);
                          return (
                            <div
                              key={rIdx}
                              style={{
                                padding: "0.7rem 0.85rem",
                                borderRadius: "10px",
                                border: "1px solid var(--border-subtle)",
                                background: "var(--bg-surface-soft)",
                                display: "flex",
                                flexDirection: "column",
                                gap: "0.45rem",
                              }}
                            >
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                                <span style={{ fontSize: "0.84rem", fontWeight: 700, color: "var(--fg-bright)" }}>
                                  {row[primaryCol.key]}
                                </span>
                                {"status" in row && (
                                  <span
                                    className={`badge ${
                                      row.status === "OVER"
                                        ? "badge-rose"
                                        : row.status === "NEAR"
                                        ? "badge-amber"
                                        : "badge-emerald"
                                    }`}
                                    style={{ fontSize: "0.62rem" }}
                                  >
                                    {row.status}
                                  </span>
                                )}
                              </div>
                              <div
                                className="tabular-nums"
                                style={{
                                  display: "grid",
                                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                                  gap: "0.4rem",
                                  fontFamily: "var(--font-mono), monospace",
                                }}
                              >
                                {restCols
                                  .filter((c) => c.key !== "status")
                                  .map((c) => {
                                    const v = row[c.key];
                                    const isNet = c.key === "net" && typeof v === "number";
                                    return (
                                      <div key={c.key}>
                                        <div style={{ fontSize: "0.6rem", color: "var(--fg-muted)", textTransform: "uppercase" }}>
                                          {c.label}
                                        </div>
                                        <div
                                          style={{
                                            fontSize: "0.74rem",
                                            fontWeight: 600,
                                            color: isNet
                                              ? v < 0
                                                ? isLight ? "#be123c" : "#fda4af"
                                                : isLight ? "#047857" : "#6ee7b7"
                                              : "var(--fg-bright)",
                                          }}
                                        >
                                          {typeof v === "number" ? v.toLocaleString("en-IN") : v}
                                        </div>
                                      </div>
                                    );
                                  })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {/* Recharts Visualization */}
                  {(viewMode === "split" || viewMode === "chart") && (
                    <div
                      style={{
                        width: "100%",
                        height: viewMode === "chart" ? "260px" : "180px",
                        padding: "0.6rem 0.5rem 0.25rem",
                        borderRadius: "10px",
                        border: "1px solid var(--border-subtle)",
                        background: "var(--bg-surface-soft)",
                      }}
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={q.chartData}
                          margin={{ top: 8, right: 12, left: -8, bottom: 2 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                          <XAxis
                            dataKey="name"
                            interval={0}
                            tick={{ fill: "var(--chart-tick)", fontSize: 10.5 }}
                            axisLine={{ stroke: "var(--border-subtle)" }}
                            tickLine={false}
                          />
                          <YAxis
                            tick={{ fill: "var(--chart-tick)", fontSize: 10 }}
                            axisLine={false}
                            tickLine={false}
                            width={48}
                            tickFormatter={(v) =>
                              q.id === "budget_variance"
                                ? `${v}%`
                                : v >= 1000
                                ? `${Math.round(v / 1000)}k`
                                : String(v)
                            }
                          />
                          <Tooltip
                            cursor={{ fill: "var(--bg-surface-strong)" }}
                            contentStyle={{
                              backgroundColor: "var(--chart-tooltip-bg)",
                              border: "1px solid var(--border-default)",
                              borderRadius: "8px",
                              fontSize: "0.76rem",
                              color: "var(--chart-tooltip-fg)",
                            }}
                          />
                          <Bar dataKey="value" name={q.chartLabel} radius={[5, 5, 0, 0]} maxBarSize={38}>
                            {q.chartData.map((entry, idx) => (
                              <Cell key={idx} fill={barColorForStatus(entry.status)} fillOpacity={0.92} />
                            ))}
                          </Bar>
                          {q.secondaryLabel && (
                            <Bar
                              dataKey="secondary"
                              name={q.secondaryLabel}
                              fill={isLight ? "#64748b" : "#94a3b8"}
                              fillOpacity={0.78}
                              radius={[5, 5, 0, 0]}
                              maxBarSize={38}
                            />
                          )}
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </>
              )}

              {/* Insight */}
              <div
                style={{
                  display: "flex",
                  gap: "0.65rem",
                  alignItems: "flex-start",
                  padding: "0.85rem 1rem",
                  borderRadius: "10px",
                  background: "var(--accent-soft)",
                  border: "1px solid var(--accent-border)",
                  fontSize: "0.81rem",
                  color: "var(--fg-primary)",
                  lineHeight: 1.6,
                }}
              >
                <Lightbulb size={15} style={{ color: "var(--accent)", flexShrink: 0, marginTop: "2px" }} />
                <div>
                  <strong style={{ color: "var(--accent)" }}>Insight: </strong>
                  {q.insight}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <p
          style={{
            marginTop: "0.95rem",
            textAlign: "center",
            fontSize: "0.75rem",
            color: "var(--fg-muted)",
          }}
        >
          Interactive simulation running client-side on sample data — no live database connection.
        </p>
      </div>

      <style>{`
        .studio-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.38rem 0.72rem;
          border-radius: 7px;
          background: var(--bg-card-solid);
          border: 1px solid var(--border-subtle);
          color: var(--fg-secondary);
          font-size: 0.74rem;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }
        .studio-btn:hover {
          background: var(--bg-surface-strong);
          color: var(--fg-bright);
          border-color: var(--border-default);
        }
        @keyframes spin-loader {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 980px) {
          .studio-workspace {
            grid-template-columns: 1fr !important;
          }
          .studio-workspace > div:first-child {
            border-right: none !important;
            border-bottom: 1px solid var(--border-subtle);
          }
        }
        @media (max-width: 640px) {
          .studio-table-desktop {
            display: none !important;
          }
          .studio-cards-mobile {
            display: flex !important;
          }
        }
      `}</style>
    </section>
  );
}
