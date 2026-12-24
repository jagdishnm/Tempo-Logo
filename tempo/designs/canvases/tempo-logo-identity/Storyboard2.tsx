import type { ComponentType } from "react";
import { Board, C } from "./ui";
import {
  AccelerandoMark,
  CountInMark,
  FourFourMark,
  LevelEMark,
  MetronomeMark,
  OffBeatMark,
  RestMark,
  StepMark,
  StrobeMark,
  SweepMark,
  SwingMark,
  SwingWordmark,
  type MarkProps,
} from "./marks";

type Item = { n: string; name: string; family: string; note: string; Mark?: ComponentType<MarkProps>; status?: "shortlist" | "rejected" };

const items: Item[] = [
  { n: "01", name: "The Swing", family: "Symbolic · Monogram", note: "T whose stem is a pendulum", Mark: SwingMark, status: "shortlist" },
  { n: "02", name: "Accelerando", family: "Geometric · Dynamic", note: "5 strokes, gaps compress", Mark: AccelerandoMark, status: "shortlist" },
  { n: "03", name: "Four‑Four", family: "Geometric · Emergence", note: "a shape rotating through one bar", Mark: FourFourMark, status: "shortlist" },
  { n: "04", name: "Count‑In", family: "Emergence · Minimal", note: "5 beats arrange into a T", Mark: CountInMark },
  { n: "05", name: "The Rest", family: "Negative space", note: "the silence between beats", Mark: RestMark },
  { n: "06", name: "Level E", family: "Typographic", note: "E arms as live levels", Mark: LevelEMark },
  { n: "07", name: "Off‑Beat", family: "Minimal · Hybrid", note: "the bar and the bounce", Mark: OffBeatMark },
  { n: "08", name: "Strobe O", family: "Dynamic", note: "an O photographed mid‑roll", Mark: StrobeMark },
  { n: "09", name: "Step", family: "Monogram t+p", note: "shared stem, one step forward", Mark: StepMark },
  { n: "10", name: "Swing Wordmark", family: "Typographic · Experimental", note: "letters settle into the beat" },
  { n: "11", name: "Sweep", family: "Dynamic", note: "metronome arc — reads as Wi‑Fi", Mark: SweepMark, status: "rejected" },
  { n: "12", name: "Metronome", family: "Literal baseline", note: "the obvious answer, logged & killed", Mark: MetronomeMark, status: "rejected" },
];

export default function Storyboard2() {
  return (
    <Board no="02" kicker="Exploration sheet · 12 directions" title="Thinking in" accent="black & white.">
      <p style={{ fontSize: 16, color: C.muted, maxWidth: 720, marginTop: -24, marginBottom: 32 }}>
        Twelve deliberately different territories, drawn on the same 100‑unit grid at the same optical weight so they compete
        on idea alone — no colour, no effects.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: C.line, border: `1px solid ${C.line}` }}>
        {items.map((it) => {
          const rejected = it.status === "rejected";
          return (
            <div key={it.n} style={{ background: C.white, padding: 24, position: "relative", height: 300, display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="tb-mono" style={{ fontSize: 11, color: C.muted }}>
                  {it.n}
                </span>
                {it.status === "shortlist" && (
                  <span className="tb-mono" style={{ fontSize: 10, background: C.ink, color: C.paper, padding: "3px 8px", borderRadius: 99 }}>
                    SHORTLIST
                  </span>
                )}
                {rejected && (
                  <span className="tb-mono" style={{ fontSize: 10, color: "#CC5659", border: "1px solid #CC5659", padding: "2px 8px", borderRadius: 99 }}>
                    REJECTED
                  </span>
                )}
              </div>
              <div style={{ flex: 1, display: "grid", placeItems: "center", opacity: rejected ? 0.35 : 1 }}>
                {it.Mark ? <it.Mark size={128} /> : <SwingWordmark size={64} />}
              </div>
              <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.02em" }}>{it.name}</div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4, gap: 8 }}>
                <span style={{ fontSize: 13, color: C.muted }}>{it.note}</span>
                <span className="tb-mono" style={{ fontSize: 10, color: C.muted, whiteSpace: "nowrap" }}>
                  {it.family}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </Board>
  );
}
