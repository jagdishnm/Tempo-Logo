// The one text block every page uses: a label, the name, one line for the idea, and one small line for why it was chosen.
import type { CSSProperties, ReactNode } from "react";
import { Wordmark } from "./brand";
import { BoldIcon, Mark, type BoldId, type Draw } from "./shared";

export function Intro({ n, name, idea, why, principle, dark = true, width = 420, style }: { n: number; name: string; idea: string; why: string; principle?: string; dark?: boolean; width?: number; style?: CSSProperties }) {
  const soft = dark ? "#9A9A9A" : "#565656";
  return (
    <div style={{ width, ...style }}>
      <div className="label" style={{ color: dark ? "#787878" : "#787878" }}>
        Kept aside · {n} of 5
      </div>
      <div style={{ fontSize: 100, letterSpacing: "-0.06em", lineHeight: 0.9, fontWeight: 460, marginTop: 12 }}>{name}</div>
      <p className="serif" style={{ fontSize: 26, lineHeight: 1.2, marginTop: 20 }}>
        {idea}
      </p>
      <p style={{ fontSize: 15, lineHeight: 1.5, color: soft, marginTop: 12, maxWidth: 380 }}>{why}</p>
      {principle && (
        <div className="mono" style={{ fontSize: 12, lineHeight: 1.5, color: soft, marginTop: 18, maxWidth: 380, display: "flex", gap: 8 }}>
          <span style={{ width: 7, height: 7, borderRadius: 9, background: "#B46CF8", flex: "none", marginTop: 5 }} />
          <span>{principle}</span>
        </div>
      )}
    </div>
  );
}

/** Icon, wordmark lockup and small sizes, in one row. */
export function IconRow({ id, draw, fg, style, lockup }: { id: BoldId; draw: Draw; fg: string; style?: CSSProperties; lockup?: ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 24, ...style }}>
      <BoldIcon id={id} size={120} />
      <div>
        {lockup ?? (
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <Mark draw={draw} size={44} color={fg} />
            <Wordmark h={40} fg={fg} />
          </div>
        )}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 9, marginTop: 14 }}>
          {[48, 32, 16].map((s) => (
            <BoldIcon key={s} id={id} size={s} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** The short heading every page shares: number, name, one line, the reason to choose it, and one small note. The layout around it differs per page. */
export function Head({ n, total = 5, name, line, why, note, dark = true, align = "left", style }: { n: number; total?: number; name: string; line: string; why: string; note: string; dark?: boolean; align?: "left" | "center"; style?: CSSProperties }) {
  const soft = dark ? "#9A9A9A" : "#565656";
  return (
    <div style={{ textAlign: align, ...style }}>
      <div className="label" style={{ color: "#787878" }}>
        {n} / {total}
      </div>
      <div style={{ fontSize: 100, letterSpacing: "-0.06em", lineHeight: 0.9, fontWeight: 460, marginTop: 12 }}>{name}</div>
      <p className="serif" style={{ fontSize: 26, lineHeight: 1.2, marginTop: 18 }}>
        {line}
      </p>
      <p style={{ fontSize: 15, lineHeight: 1.45, marginTop: 12, maxWidth: 440, marginLeft: align === "center" ? "auto" : 0, marginRight: align === "center" ? "auto" : 0 }}>
        <span style={{ color: soft }}>Why choose it: </span>
        {why}
      </p>
      <div className="mono" style={{ fontSize: 12, color: soft, marginTop: 14 }}>
        {note}
      </div>
    </div>
  );
}
