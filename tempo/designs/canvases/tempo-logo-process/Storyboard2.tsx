import type { ReactNode } from "react";
import { Board, C } from "./ui";
import { SwingMark } from "./brand";
import { CursorBreak, FlowCommitT, M, PlayheadBeats } from "./marks2";
import { Generic, PixelVector, Split } from "./marks3";

const Step = ({ n, t, children }: { n: string; t: string; children: ReactNode }) => (
  <div>
    <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 12 }}>
      <span className="tb-mono" style={{ fontSize: 12, color: C.accent }}>
        {n}
      </span>
      <span style={{ fontSize: 24, fontWeight: 500, letterSpacing: "-0.03em" }}>{t}</span>
    </div>
    {children}
  </div>
);

const feedback = [
  "“I didn't like any of them.”",
  "“Inspirations, techniques and directions… none of them were used.”",
  "“Look at some competitors like Figma.”",
  "“Do something creative.”",
  "“Creative, unique and out of the box.”",
  "“The brand identity would be the same as existing — just the logo.”",
];

const keywords: [string, string][] = [
  ["Retain", "The existing Tempo wordmark"],
  ["Retain", "Brand colours and typefaces"],
  ["Reduce", "Literal letter‑T constructions"],
  ["Reduce", "Props bolted onto a letter"],
  ["Add", "A source outside software"],
  ["Add", "One idea you discover, not read"],
];

export default function Storyboard2() {
  return (
    <Board no="02" kicker="Phase 2 · Creative direction — first drafts → feedback → synthesis → keywords" title="What the feedback" accent="is really saying.">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
        <Step n="A" t="First drafts (previous boards)">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 1, background: C.line, border: `1px solid ${C.line}` }}>
            {[
              <SwingMark key="s" size={64} />,
              <M key="c" size={64}><CursorBreak /></M>,
              <M key="m" size={64}><FlowCommitT /></M>,
              <M key="p" size={64}><PlayheadBeats /></M>,
              <M key="sp" size={64}><Split /></M>,
              <M key="g" size={64}><Generic /></M>,
              <M key="pv" size={64}><PixelVector /></M>,
            ].map((el, i) => (
              <div key={i} style={{ background: C.white, height: 110, display: "grid", placeItems: "center", opacity: 0.55, ["--sk-bg" as string]: C.white }}>
                {el}
              </div>
            ))}
          </div>
          <p style={{ fontSize: 14, color: C.graphite, marginTop: 10 }}>
            Three rounds, one pattern: every mark starts from the letter T and adds a software object to it.
          </p>
        </Step>

        <Step n="B" t="Feedback">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {feedback.map((f) => (
              <div key={f} className="tb-serif" style={{ background: "#FFF4D7", padding: "12px 14px", fontSize: 17, lineHeight: 1.25 }}>
                {f}
              </div>
            ))}
          </div>
        </Step>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 48, marginTop: 44 }}>
        <Step n="C" t="Synthesis · appear vs appeal">
          <div style={{ position: "relative", height: 330, background: C.white, border: `1px solid ${C.line}` }}>
            <div style={{ position: "absolute", left: 60, top: 35, width: 260, height: 260, borderRadius: 999, background: "rgba(255,137,140,.25)" }} />
            <div style={{ position: "absolute", left: 250, top: 35, width: 260, height: 260, borderRadius: 999, background: "rgba(165,230,196,.45)" }} />
            <div style={{ position: "absolute", left: 84, top: 120, width: 150, fontSize: 15, lineHeight: 1.3 }}>
              <b>Appears like</b>
              <br />a logo for a design tool: a letter, a cursor, a handle
              <div style={{ color: "#CC5659", fontSize: 22, marginTop: 6 }}>✕</div>
            </div>
            <div style={{ position: "absolute", left: 345, top: 120, width: 150, fontSize: 15, lineHeight: 1.3 }}>
              <b>Appeals to</b>
              <br />people who make things: an image from the world, with a meaning to find
              <div style={{ color: "#009A53", fontSize: 22, marginTop: 6 }}>✓</div>
            </div>
            <div style={{ position: "absolute", right: 24, top: 24, width: 150, fontSize: 13, color: C.graphite, lineHeight: 1.4 }}>
              The reference file made the same turn: its final mark came from people seen from above, not from the letters P and V.
            </div>
          </div>
        </Step>

        <Step n="D" t="Keywords">
          <div>
            {keywords.map(([k, v]) => (
              <div key={v} style={{ display: "grid", gridTemplateColumns: "90px 1fr", alignItems: "center", padding: "11px 0", borderTop: `1px solid ${C.line}` }}>
                <span
                  className="tb-mono"
                  style={{ fontSize: 11, color: k === "Reduce" ? "#CC5659" : k === "Add" ? C.accent : "#009A53", textTransform: "uppercase" }}
                >
                  {k}
                </span>
                <span style={{ fontSize: 19, letterSpacing: "-0.02em" }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 18, display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["In sync", "Hand‑made", "Real", "Fluent", "Fearless", "Together"].map((p) => (
              <span key={p} style={{ background: "#D4F2E1", border: "1px solid #A5E6C4", padding: "7px 16px", borderRadius: 999, fontSize: 17, fontWeight: 600 }}>
                {p}
              </span>
            ))}
          </div>
          <div className="tb-mono" style={{ fontSize: 11, color: C.muted, marginTop: 8 }}>
            ↑ attributes from the ethos
          </div>
        </Step>
      </div>
    </Board>
  );
}
