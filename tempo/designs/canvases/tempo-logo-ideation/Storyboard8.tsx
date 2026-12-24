import type { ComponentType } from "react";
import { Board, C } from "./ui";
import { Wordmark } from "./brand";
import { M, Sketch, type Note } from "./marks2";
import { Generic, Kit, KIT_COLORS, PixelVector, Split, type MP } from "./marks3";

const horizon =
  "radial-gradient(120% 70% at 50% 120%, rgba(255,167,169,.5) 0%, rgba(205,157,250,.22) 32%, rgba(1,1,1,0) 60%), #010101";

type D = {
  n: string;
  name: string;
  line: string;
  Mark: ComponentType<MP>;
  notes: Note[];
  colour: MP; // props for the colour version on dark
  self?: boolean; // mark is its own container (no rounded square needed)
  lesson: string;
  risk: string;
};

const dirs: D[] = [
  {
    n: "A",
    name: "Split",
    line: "The T is the gap between the panes: toolbar, design, code.",
    Mark: Split,
    notes: [
      { t: "Toolbar", x: -6, y: 12, to: [5, 15] },
      { t: "Design pane", x: -6, y: 70, to: [5, 68] },
      { t: "Code pane", x: 106, y: 70, to: [90, 60] },
      { t: "T = negative space", x: 106, y: 30, to: [60, 32] },
    ],
    colour: { fg: C.paper, accent: C.signal },
    self: true,
    lesson: "Made of the product's material — it is Tempo's own split view.",
    risk: "Without the code lines it can read as a generic layout icon.",
  },
  {
    n: "B",
    name: "Kit",
    line: "Five primitives, five letters, five tokens — assembled into a T.",
    Mark: Kit,
    notes: [
      { t: "Shape", x: -6, y: 10, to: [4, 16] },
      { t: "Frame", x: 50, y: -3, to: [50, 5], a: "middle" },
      { t: "Run", x: 106, y: 10, to: [94, 16] },
      { t: "Code", x: 106, y: 54, to: [66, 52] },
      { t: "Curve", x: 106, y: 90, to: [62, 88] },
    ],
    colour: { colors: KIT_COLORS },
    lesson: "Colour is the idea — uses Tempo's five token colours.",
    risk: "Closest to Figma's playbook; could feel like a follower.",
  },
  {
    n: "C",
    name: "Generic <T>",
    line: "Designers see a resize handle. Engineers see <T>.",
    Mark: Generic,
    notes: [
      { t: "< > = code tag", x: -6, y: 60, to: [12, 40] },
      { t: "↔ = resize", x: 106, y: 60, to: [88, 40] },
      { t: "<T> generic type", x: 106, y: 86, to: [58, 84] },
    ],
    colour: { fg: C.paper, accent: C.signal },
    lesson: "One constructive move — only the crossbar's ends change.",
    risk: "Can read as a signpost or double arrow before it reads as T.",
  },
  {
    n: "D",
    name: "Pixel → Vector",
    line: "One corner is stepped by hand, the other resolved by code.",
    Mark: PixelVector,
    notes: [
      { t: "Every pixel", x: -6, y: 60, to: [24, 44] },
      { t: "Smooth curve", x: 106, y: 60, to: [70, 40] },
      { t: "Same T, two languages", x: 50, y: 108, to: [50, 94], a: "middle" },
    ],
    colour: { fg: C.paper, accent: C.signal },
    lesson: "Owns a silhouette — asymmetric, needs no container.",
    risk: "The steps soften below 24px; reads as a bracketed T.",
  },
];

function Column({ d }: { d: D }) {
  const { Mark } = d;
  const icon = (s: number) =>
    d.self ? (
      <M size={s}>
        <Mark fg={C.paper} accent={C.signal} small={s < 40} />
      </M>
    ) : (
      <div style={{ width: s, height: s, borderRadius: s * 0.22, background: C.paper, display: "grid", placeItems: "center" }}>
        <M size={s * 0.72}>
          <Mark fg={C.ink} small={s < 40} />
        </M>
      </div>
    );
  return (
    <div>
      <div className="tb-mono" style={{ fontSize: 11, color: C.muted }}>
        DIRECTION {d.n}
      </div>
      <div style={{ fontSize: 34, fontWeight: 480, letterSpacing: "-0.05em", marginTop: 4 }}>{d.name}</div>
      <p className="tb-serif" style={{ fontSize: 17, color: C.accent, marginTop: 4, minHeight: 44, lineHeight: 1.25 }}>
        {d.line}
      </p>

      <div style={{ background: C.white, border: `1px solid ${C.line}`, padding: "14px 0 10px", marginTop: 12, display: "grid", placeItems: "center" }}>
        <Sketch w={330} notes={d.notes}>
          <Mark />
        </Sketch>
      </div>

      <div style={{ background: horizon, height: 250, display: "grid", placeItems: "center", marginTop: 12 }}>
        <M size={150}>
          <Mark {...d.colour} />
        </M>
      </div>

      <div style={{ background: C.night, height: 96, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginTop: 12 }}>
        <M size={44}>
          <Mark {...d.colour} small />
        </M>
        <Wordmark h={40} fg={C.paper} />
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: 14, marginTop: 12, background: C.surface, padding: 16 }}>
        {[72, 32, 16].map((s) => (
          <div key={s}>{icon(s)}</div>
        ))}
        <span className="tb-mono" style={{ fontSize: 10, color: "#9A9A9A", marginLeft: "auto" }}>
          72 · 32 · 16
        </span>
      </div>

      <div style={{ marginTop: 16, fontSize: 14, lineHeight: 1.45 }}>
        <div style={{ padding: "8px 0", borderTop: `1px solid ${C.line}` }}>
          <span className="tb-label">Lesson applied · </span>
          {d.lesson}
        </div>
        <div style={{ padding: "8px 0", borderTop: `1px solid ${C.line}`, color: C.graphite }}>
          <span className="tb-label" style={{ color: "#CC5659" }}>
            Risk ·{" "}
          </span>
          {d.risk}
        </div>
      </div>
    </div>
  );
}

export default function Storyboard8() {
  return (
    <Board no="08" kicker="Round 3 · built from one idea, not a T with a prop" title="Made of" accent="design and code.">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 28 }}>
        {dirs.map((d) => (
          <Column key={d.n} d={d} />
        ))}
      </div>
    </Board>
  );
}
