// Presentation shell for the TEMPO identity boards (canvas narration only — not product UI).
import type { CSSProperties, ReactNode } from "react";
import "./board.css";

// Palette taken from tempo.new's live design tokens.
export const C = {
  night: "#010101", // page background
  surface: "#191919", // graphite-900 cards / nav
  ink: "#0E0E0E", // graphite-950 — the mark on light
  paper: "#F4F1EA", // cream — headline text on tempo.new
  white: "#FFFFFF",
  signal: "#A5E6C4", // kiwi-400 — the mint “code” highlight (fills only, never text on light)
  accent: "#820AF4", // lavender-700 — accent text on light surfaces
  lilac: "#CD9DFA", // lavender-400
  violet: "#9B3BF6", // lavender-600 — product UI accent
  salmon: "#FF898C", // salmon-600
  mustard: "#FFD55F", // mustard-600
  graphite: "#565656", // graphite-600
  mist: "#D4D4D4", // graphite-200
  line: "#E3E3E3", // graphite-150
  muted: "#787878", // graphite-500
};

export function Board({
  no,
  kicker,
  title,
  accent,
  width = 1600,
  dark = false,
  children,
  className,
  style,
}: {
  no: string;
  kicker: string;
  title: string;
  accent: string;
  width?: number;
  dark?: boolean;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const fg = dark ? C.paper : C.ink;
  return (
    <div
      className={`tb ${className ?? ""}`}
      style={{ width, background: dark ? C.night : C.paper, color: fg, padding: "56px 64px 48px", ...style }}
    >
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 48 }}>
        <div>
          <div className="tb-label" style={{ color: dark ? "#9A9A9A" : C.muted }}>
            {no} — {kicker}
          </div>
          <h2 style={{ margin: "14px 0 0", fontSize: 60, lineHeight: 0.95, fontWeight: 480, letterSpacing: "-0.045em" }}>
            {title}{" "}
            <span
              style={{
                color: dark ? C.signal : C.ink,
                padding: "0 10px 4px",
                outline: `1.5px solid ${dark ? C.signal : C.accent}`,
                background: dark ? "rgba(165,230,196,.08)" : "rgba(130,10,244,.06)",
                position: "relative",
                display: "inline-block",
              }}
            >
              {accent}
              {[
                { left: -5, top: -5 },
                { right: -5, top: -5 },
                { left: -5, bottom: -5 },
                { right: -5, bottom: -5 },
              ].map((p, i) => (
                <span
                  key={i}
                  style={{ position: "absolute", width: 8, height: 8, background: dark ? C.night : C.paper, border: `1.5px solid ${dark ? C.signal : C.accent}`, ...p }}
                />
              ))}
            </span>
          </h2>
        </div>
        <div className="tb-label" style={{ textAlign: "right", color: dark ? "#9A9A9A" : C.muted }}>
          TEMPO
          <br />
          Logo Identity Exploration
          <br />
          v1.0 · Dec 2026
        </div>
      </header>
      {children}
      <footer
        className="tb-label"
        style={{
          marginTop: 48,
          paddingTop: 16,
          borderTop: `1px solid ${dark ? "#232323" : C.line}`,
          display: "flex",
          justifyContent: "space-between",
          color: dark ? "#787878" : C.muted,
        }}
      >
        <span>Tempo — find the rhythm of making</span>
        <span>{no}</span>
      </footer>
    </div>
  );
}

export function Tag({ children, color = C.ink, bg = "transparent" }: { children: ReactNode; color?: string; bg?: string }) {
  return (
    <span
      className="tb-mono"
      style={{
        display: "inline-block",
        fontSize: 11,
        padding: "4px 10px",
        borderRadius: 999,
        border: `1px solid ${color}33`,
        color,
        background: bg,
        marginRight: 6,
        marginBottom: 6,
      }}
    >
      {children}
    </span>
  );
}

export function Field({ label, children, dark = false }: { label: string; children: ReactNode; dark?: boolean }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div className="tb-label" style={{ marginBottom: 6, color: dark ? "#9A9A9A" : C.muted }}>
        {label}
      </div>
      <div style={{ fontSize: 14, lineHeight: 1.5 }}>{children}</div>
    </div>
  );
}
