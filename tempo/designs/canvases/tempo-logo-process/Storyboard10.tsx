import type { ComponentType, ReactNode } from "react";
import { Board, C } from "./ui";
import { M } from "./marks2";
import { horizon, Lockup } from "./Concept";
import { BraceT, BracketT, HandleT, NibT, type P5 } from "./marks5";

const G = "#D4D4D4";
const DESIGN = "#820AF4";
const CODE = "#009A53";

const rows: { name: string; Mark: ComponentType<P5>; s: [string, string, string]; gestalt: string }[] = [
  {
    name: "Bracket T",
    Mark: BracketT,
    s: ["A T, split down the middle.", "One half is a frame corner: the designer's side of the canvas.", "The other half is a square bracket: the engineer's side. The gap between them is the text caret."],
    gestalt: "Closure joins two separate parts into one letter. Figure–ground turns the empty gap into a caret. Symmetry says the two sides are equals.",
  },
  {
    name: "Brace T",
    Mark: BraceT,
    s: ["A T with raised arms.", "The arms are a dimension brace: how a designer marks a measurement.", "The same arms are a curly brace on its side: how every block of code opens."],
    gestalt: "Continuity carries the eye along one unbroken stroke, so two arms become one stem. One shape, two readings: the fusion is complete.",
  },
  {
    name: "Handle T",
    Mark: HandleT,
    s: ["A T with weighted ends.", "The crossbar is a bezier handle: an anchor point and two control points.", "The stem is the I‑beam text cursor, with its foot."],
    gestalt: "Similarity groups the two round ends as a pair. Continuity runs the handle through the anchor. Symmetry reads as balance — design and code weighed equally.",
  },
  {
    name: "Nib T",
    Mark: NibT,
    s: ["A T that comes to a point.", "The stem is a pen‑tool nib: drawing by hand.", "The slit in the nib is a text caret: writing code."],
    gestalt: "Figure–ground: the caret exists only as the space cut out of the nib. Closure completes the T from a bar and a wedge.",
  },
];

function Step({ n, cap, children }: { n: string; cap: string; children: ReactNode }) {
  return (
    <div>
      <div style={{ background: C.white, border: `1px solid ${C.line}`, height: 170, display: "grid", placeItems: "center", ["--sk-bg" as string]: C.white }}>{children}</div>
      <div style={{ display: "grid", gridTemplateColumns: "22px 1fr", marginTop: 8, fontSize: 13, lineHeight: 1.4 }}>
        <span className="tb-mono" style={{ color: C.muted }}>
          {n}
        </span>
        <span>{cap}</span>
      </div>
    </div>
  );
}

export default function Storyboard10() {
  return (
    <Board no="A6" kicker="Shortlist · how the eye reads each mark, step by step" title="First a T, then design," accent="then code.">
      <div style={{ display: "flex", gap: 18, marginBottom: 8, fontSize: 13 }}>
        <span><b style={{ color: DESIGN }}>■</b> design reading</span>
        <span><b style={{ color: CODE }}>■</b> code reading</span>
      </div>
      {rows.map((r) => (
        <div key={r.name} style={{ display: "grid", gridTemplateColumns: "210px repeat(3, 1fr) 1.25fr", gap: 16, borderTop: `1px solid ${C.line}`, padding: "22px 0", alignItems: "start" }}>
          <div>
            <div style={{ fontSize: 28, fontWeight: 500, letterSpacing: "-0.04em" }}>{r.name}</div>
            <div className="tb-label" style={{ marginTop: 14, marginBottom: 6 }}>
              Gestalt at work
            </div>
            <p style={{ fontSize: 13, color: C.graphite, lineHeight: 1.45 }}>{r.gestalt}</p>
          </div>
          <Step n="1" cap={r.s[0]}>
            <M size={120}>
              <r.Mark />
            </M>
          </Step>
          <Step n="2" cap={r.s[1]}>
            <M size={120}>
              <r.Mark fg={G} d={DESIGN} c={r.Mark === BraceT ? undefined : G} />
            </M>
          </Step>
          <Step n="3" cap={r.s[2]}>
            <M size={120}>
              <r.Mark fg={G} c={CODE} d={r.Mark === BraceT ? undefined : G} />
            </M>
          </Step>
          <div>
            <div style={{ background: horizon, height: 170, display: "flex", alignItems: "center", justifyContent: "space-around", ["--sk-bg" as string]: "#010101" }}>
              <M size={110}>
                <r.Mark fg={C.paper} />
              </M>
              <Lockup Mark={r.Mark} h={30} fg={C.paper} />
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 12, marginTop: 10 }}>
              {[40, 24, 16].map((s) => (
                <div key={s} style={{ width: s, height: s, borderRadius: s * 0.22, background: C.night, display: "grid", placeItems: "center", ["--sk-bg" as string]: "#010101" }}>
                  <M size={s * 0.72}>
                    <r.Mark fg={C.paper} />
                  </M>
                </div>
              ))}
              <span className="tb-mono" style={{ fontSize: 10, color: C.muted }}>
                40 · 24 · 16 px
              </span>
            </div>
          </div>
        </div>
      ))}
    </Board>
  );
}
