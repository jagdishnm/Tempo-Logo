import type { ComponentType } from "react";
import { Board, C, Field, Tag } from "./ui";
import { AccelerandoMark, CountInMark, FourFourMark, LevelEMark, SwingMark, SwingWordmark, type MarkProps } from "./marks";

type Concept = {
  n: string;
  name: string;
  idea: string;
  psych: string;
  gestalt: string[];
  form: string;
  colour: { swatches: string[]; note: string };
  unique: string;
  Mark?: ComponentType<MarkProps>;
  tile: { bg: string; fg: string };
};

const concepts: Concept[] = [
  {
    n: "01",
    name: "The Swing",
    idea: "A capital T whose stem is a pendulum caught mid‑swing. The crossbar is the steady beat; the stem and its weighted bob are the momentum it releases.",
    psych: "Horizontal = stability and trust. One 16° diagonal = directed energy. The heavy bob below the pivot reads as weight and inevitability — this thing will swing back. Calm confidence, not hype.",
    gestalt: ["Closure — the arc of travel is implied", "Continuity — eye follows stem to bob", "Figure‑ground in app icon"],
    form: "Square‑ended crossbar for precision, round bob for the human beat. Pivot 3u left of centre so the swung mass lands on the optical axis.",
    colour: { swatches: [C.ink, C.paper, C.signal], note: "Ink & cream with Mint for the moment of the beat — straight from tempo.new." },
    unique: "A letter, a metronome and a gesture at once — without ever drawing a clock or a note.",
    Mark: SwingMark,
    tile: { bg: C.signal, fg: C.ink },
  },
  {
    n: "02",
    name: "Accelerando",
    idea: "Five strokes for the five letters of T‑E‑M‑P‑O. The gaps between them compress left to right, so the mark literally speeds up as you read it.",
    psych: "Rhythm via repetition creates trust; the compression creates anticipation — the feeling right before a drop. Upright strokes stay disciplined.",
    gestalt: ["Similarity — identical strokes", "Proximity — shrinking gaps = acceleration", "Emergence — tempo appears from spacing"],
    form: "Round‑capped strokes 9u wide; gap ratio 16:11:7:4 (≈ ×0.68 each beat).",
    colour: { swatches: [C.ink, C.lilac, C.paper], note: "Each stroke can carry a step of a scale in product states." },
    unique: "The idea lives entirely in negative space — the strokes are ordinary, the intervals are the logo.",
    Mark: AccelerandoMark,
    tile: { bg: C.lilac, fg: C.ink },
  },
  {
    n: "03",
    name: "Four‑Four",
    idea: "One quarter‑disc rotating 90° per beat through a bar of 4/4. Four frames of an animation printed side by side — the eye assembles them into a spinning pinwheel.",
    psych: "Rotational symmetry signals coordination and teamwork; the hard‑edged quarters keep it engineered rather than whimsical.",
    gestalt: ["Emergence — rotation from four stills", "Symmetry & order — C4 rotational", "Closure — the implied circle"],
    form: "2×2 modular grid, 6u gutters, 40u radii. Built entirely from one shape.",
    colour: { swatches: [C.ink, C.signal, C.mist], note: "Each quadrant can light up in sequence as a loader / beat indicator." },
    unique: "A logo that is a storyboard — perfect for a company that designs on canvases.",
    Mark: FourFourMark,
    tile: { bg: C.ink, fg: C.paper },
  },
  {
    n: "04",
    name: "Count‑In",
    idea: "The drummer's “1‑2‑3‑4” before the song. Five dots — one per letter — arranged so a T emerges only when the group is seen together.",
    psych: "Dots feel human, friendly, countable. Discrete beats suggest a team of individuals moving as one.",
    gestalt: ["Proximity", "Emergence", "Similarity"],
    form: "Equal 20u dots on a 28u pitch.",
    colour: { swatches: [C.ink, C.signal, C.paper], note: "One dot in Mint marks “now”." },
    unique: "Approachable, but the dot‑grid territory is crowded in tech identities.",
    Mark: CountInMark,
    tile: { bg: C.paper, fg: C.ink },
  },
  {
    n: "05",
    name: "Level E",
    idea: "The E's three arms set to different lengths like live meter levels — the wordmark's heart is an instrument reading.",
    psych: "Measurement and precision; reads as analytical and pro‑grade.",
    gestalt: ["Similarity", "Continuity along the spine"],
    form: "Arms 76 / 48 / 64u on a 16u spine.",
    colour: { swatches: [C.ink, C.lilac, C.paper], note: "Monochrome — data‑like." },
    unique: "Clever inside a wordmark; weak as a standalone (drifts toward a menu icon).",
    Mark: LevelEMark,
    tile: { bg: C.mist, fg: C.ink },
  },
  {
    n: "06",
    name: "Swing Wordmark",
    idea: "Each letter leans a little less than the last (−18° → 0°), so the word decelerates from motion into poise — the moment a team finds its groove.",
    psych: "Kinetic, expressive, editorial. Feels like a magazine or a music label.",
    gestalt: ["Continuity", "Similarity with progressive change"],
    form: "Per‑glyph skew in 5° steps on a grotesk.",
    colour: { swatches: [C.ink, C.paper], note: "Pure type, no colour needed." },
    unique: "Expressive, but needs a companion symbol for small sizes.",
    tile: { bg: C.white, fg: C.ink },
  },
];

function Card({ c, big }: { c: Concept; big: boolean }) {
  return (
    <div style={{ background: C.white, border: `1px solid ${C.line}`, display: "grid", gridTemplateColumns: big ? "320px 1fr" : "1fr", minHeight: big ? 420 : 0 }}>
      <div style={{ background: c.tile.bg, display: "grid", placeItems: "center", minHeight: big ? 420 : 220, position: "relative" }}>
        <span className="tb-mono" style={{ position: "absolute", top: 16, left: 16, fontSize: 11, color: c.tile.fg, opacity: 0.7 }}>
          {c.n}
        </span>
        {c.Mark ? <c.Mark size={big ? 200 : 120} fg={c.tile.fg} /> : <SwingWordmark size={big ? 80 : 56} fg={c.tile.fg} />}
      </div>
      <div style={{ padding: big ? 32 : 24 }}>
        <div style={{ fontSize: big ? 32 : 22, fontWeight: 600, letterSpacing: "-0.03em", marginBottom: 12 }}>{c.name}</div>
        <p style={{ fontSize: big ? 17 : 14, lineHeight: 1.45, marginBottom: 20 }}>{c.idea}</p>
        <div style={{ display: "grid", gridTemplateColumns: big ? "1fr 1fr" : "1fr", columnGap: 28 }}>
          <Field label="Psychology">{c.psych}</Field>
          {big && <Field label="Typography & form">{c.form}</Field>}
          <Field label="Gestalt">
            <div style={{ marginTop: 2 }}>
              {c.gestalt.map((g) => (
                <Tag key={g}>{g}</Tag>
              ))}
            </div>
          </Field>
          <Field label="Colour direction">
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              {c.colour.swatches.map((s) => (
                <span key={s} style={{ width: 18, height: 18, borderRadius: 99, background: s, border: `1px solid ${C.line}` }} />
              ))}
              <span style={{ fontSize: 13, color: C.muted, marginLeft: 6 }}>{c.colour.note}</span>
            </div>
          </Field>
        </div>
        <div style={{ borderTop: `1px solid ${C.line}`, paddingTop: 14, marginTop: 4 }}>
          <span className="tb-label">What makes it distinctive · </span>
          <span className="tb-serif" style={{ fontSize: big ? 20 : 17 }}>
            {c.unique}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Storyboard3() {
  return (
    <Board no="03" kicker="Concept deep‑dives" title="Six ideas," accent="six reasons.">
      <div style={{ display: "grid", gap: 24 }}>
        {concepts.slice(0, 3).map((c) => (
          <Card key={c.n} c={c} big />
        ))}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {concepts.slice(3).map((c) => (
            <Card key={c.n} c={c} big={false} />
          ))}
        </div>
      </div>
    </Board>
  );
}
