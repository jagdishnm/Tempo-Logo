import type { ComponentType } from "react";
import { Board, C } from "./ui";
import { Wordmark } from "./brand";
import { FlowT, M } from "./marks2";
import { horizon } from "./Concept";

const I = "#0E0E0E";
type P = { fg?: string; c?: string; blink?: boolean };

/* Shape + Caret — a rounded shape (design) above a square text caret (code). Two shapes, one gap. */
const CaretT = ({ fg = I, c, blink }: P) => (
  <g>
    <rect x="8" y="14" width="84" height="22" rx="11" fill={fg} />
    <rect className={blink ? "tb-blink" : undefined} x="41" y="44" width="18" height="48" fill={c ?? fg} />
  </g>
);
/* Two Corners — two identical corners, mirrored. One for each discipline. */
const CornerT = ({ fg = I, c }: P) => (
  <g>
    <path d="M6 14 H45 V90 H27 V34 H6 Z" fill={fg} />
    <path d="M94 14 H55 V90 H73 V34 H94 Z" fill={c ?? fg} />
  </g>
);
/* Line + Point — a line of code above the point of a pen. */
const PointT = ({ fg = I, c }: P) => (
  <g>
    <rect x="8" y="12" width="84" height="18" fill={c ?? fg} />
    <polygon points="32,38 68,38 50,92" fill={fg} />
  </g>
);
/* Two into One — two arms flow into a single stem. One shape. */
const MergeT = ({ fg = I }: P) => <FlowT fg={fg} />;

const marks: { name: string; Mark: ComponentType<P>; eq: string; gestalt: string }[] = [
  { name: "Shape + Caret", Mark: CaretT, eq: "A shape (design) over a text caret (code).", gestalt: "Closure" },
  { name: "Two Corners", Mark: CornerT, eq: "Two equal halves: designer and engineer.", gestalt: "Symmetry" },
  { name: "Line + Point", Mark: PointT, eq: "A line of code over the point of a pen.", gestalt: "Proximity" },
  { name: "Two into One", Mark: MergeT, eq: "Two arms flow into a single stem.", gestalt: "Continuity" },
];

const rules = ["Two shapes at most: one for design, one for code.", "Nothing is drawn that the T does not need.", "The idea lives where the two shapes meet."];

export default function Storyboard11() {
  return (
    <Board no="06" kicker="Creative direction · reduced" title="Two shapes." accent="One T.">
      <div style={{ display: "grid", gridTemplateColumns: "420px 1fr", gap: 40 }}>
        <div style={{ background: C.night, color: C.paper, padding: 32 }}>
          <div className="tb-label" style={{ color: "#9A9A9A" }}>
            Creative direction
          </div>
          <p style={{ fontSize: 34, lineHeight: 1.1, letterSpacing: "-0.04em", marginTop: 14 }}>
            Design and code are two things. Tempo is the moment <span style={{ color: C.signal }}>they meet.</span>
          </p>
          <div style={{ marginTop: 28 }}>
            {rules.map((r, i) => (
              <div key={r} style={{ display: "grid", gridTemplateColumns: "30px 1fr", padding: "12px 0", borderTop: "1px solid #232323", fontSize: 16, lineHeight: 1.35 }}>
                <span className="tb-mono" style={{ color: C.signal, fontSize: 12 }}>
                  0{i + 1}
                </span>
                {r}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {marks.map((m) => (
            <div key={m.name}>
              <div style={{ background: C.white, border: `1px solid ${C.line}`, height: 300, display: "grid", placeItems: "center" }}>
                <M size={150}>
                  <m.Mark />
                </M>
              </div>
              <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: "-0.03em", marginTop: 12 }}>{m.name}</div>
              <p style={{ fontSize: 14, color: C.graphite, marginTop: 4, lineHeight: 1.4 }}>{m.eq}</p>
              <span className="tb-mono" style={{ display: "inline-block", fontSize: 10, border: `1px solid ${C.mist}`, borderRadius: 99, padding: "3px 9px", marginTop: 8 }}>
                {m.gestalt}
              </span>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 10, marginTop: 12 }}>
                {[32, 16].map((s) => (
                  <M key={s} size={s}>
                    <m.Mark />
                  </M>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="tb-label" style={{ marginTop: 44, marginBottom: 12 }}>
        Recommended · Shape + Caret
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr", gap: 16 }}>
        <div style={{ background: horizon, height: 340, display: "grid", placeItems: "center" }}>
          <M size={190}>
            <CaretT fg={C.paper} c={C.signal} blink />
          </M>
        </div>
        <div style={{ display: "grid", gap: 16 }}>
          <div style={{ background: C.night, display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
            <M size={52}>
              <CaretT fg={C.paper} c={C.signal} />
            </M>
            <Wordmark h={46} fg={C.paper} />
          </div>
          <div style={{ background: C.white, border: `1px solid ${C.line}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
            <M size={52}>
              <CaretT />
            </M>
            <Wordmark h={46} />
          </div>
        </div>
        <div style={{ background: C.white, border: `1px solid ${C.line}`, padding: 28 }}>
          <p style={{ fontSize: 24, lineHeight: 1.2, letterSpacing: "-0.03em" }}>
            A shape. A caret. Together, a T — and the caret blinks, <span className="tb-serif" style={{ color: C.accent }}>keeping time.</span>
          </p>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 14, marginTop: 28 }}>
            {[64, 32, 16].map((s) => (
              <div key={s} style={{ width: s, height: s, borderRadius: s * 0.22, background: C.night, display: "grid", placeItems: "center" }}>
                <M size={s * 0.66}>
                  <CaretT fg={C.paper} c={C.signal} />
                </M>
              </div>
            ))}
            <span className="tb-mono" style={{ fontSize: 10, color: C.muted }}>
              64 · 32 · 16 px
            </span>
          </div>
        </div>
      </div>
    </Board>
  );
}
