import type { ReactNode } from "react";
import { C } from "./ui";

/** One ideation row: attribute label on the left, a sequence of sketches on the right. */
export function Row({ n, k, title, note, children }: { n: string; k: string; title: string; note: string; children: ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "230px 1fr", borderTop: `1px solid ${C.line}`, padding: "28px 0 20px" }}>
      <div style={{ paddingRight: 20 }}>
        <div className="tb-mono" style={{ fontSize: 11, color: C.muted }}>
          {n}
        </div>
        <span style={{ display: "inline-block", marginTop: 8, background: "#EEEEEE", padding: "4px 10px", fontSize: 13, fontWeight: 600 }}>{k}</span>
        <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1.1, marginTop: 12 }}>{title}</div>
        <p className="tb-serif" style={{ fontSize: 16, color: C.accent, marginTop: 10, lineHeight: 1.3 }}>
          {note}
        </p>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "flex-start", flexWrap: "wrap" }}>{children}</div>
    </div>
  );
}
