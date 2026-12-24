import type { ComponentType } from "react";
import { Board, C } from "./ui";
import { Wordmark } from "./brand";
import { CursorBreak, FlowCommitT, M, PlayheadBeats, WordWithSymbol } from "./marks2";

const horizon =
  "radial-gradient(120% 70% at 50% 120%, rgba(255,167,169,.5) 0%, rgba(205,157,250,.22) 32%, rgba(1,1,1,0) 60%), #010101";

type F = {
  n: string;
  name: string;
  line: string;
  Mark: ComponentType<{ fg?: string }>;
  meanings: string[];
  gestalt: string;
  feel: string;
};

const finalists: F[] = [
  {
    n: "01",
    name: "The Cursor",
    line: "The designer's pointer, cut out of the engineer's letter.",
    Mark: CursorBreak,
    meanings: ["Letter T — set like code", "Pointer — the designer's hand on the canvas", "Breaking out — freedom beyond the frame"],
    gestalt: "Figure–ground · the pointer is pure negative space",
    feel: "Precise, hands‑on, a little rebellious",
  },
  {
    n: "02",
    name: "The Merge",
    line: "Two branches — design and code — flow into one production stem.",
    Mark: FlowCommitT,
    meanings: ["Letter T — one continuous flow", "Git merge — designers review PRs too", "Dot — the human / the commit"],
    gestalt: "Continuity · two paths read as one stroke",
    feel: "Fluent, collaborative, calm momentum",
  },
  {
    n: "03",
    name: "The Playhead",
    line: "The T keeps time: one bar of four beats, and the moment that is now.",
    Mark: PlayheadBeats,
    meanings: ["Letter T — a playhead on a timeline", "Four beats — tempo, rhythm, a 4/4 bar", "Now — real‑time, live canvas"],
    gestalt: "Closure + proximity · gaps read as rhythm",
    feel: "Energetic, timed, product‑native",
  },
];

function Column({ f }: { f: F }) {
  const { Mark } = f;
  return (
    <div style={{ ["--sk-bg" as string]: C.night }}>
      <div className="tb-mono" style={{ fontSize: 11, color: "#9A9A9A" }}>
        FINALIST {f.n}
      </div>
      <div style={{ fontSize: 40, fontWeight: 480, letterSpacing: "-0.05em", marginTop: 6 }}>{f.name}</div>
      <p className="tb-serif" style={{ fontSize: 18, color: "#BABABA", marginTop: 6, minHeight: 50 }}>
        {f.line}
      </p>

      <div style={{ background: horizon, height: 300, display: "grid", placeItems: "center", marginTop: 16, border: "1px solid #191919" }}>
        <M size={170}>
          <Mark fg={C.paper} />
        </M>
      </div>

      <div style={{ background: "#0A0A0A", border: "1px solid #191919", height: 120, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginTop: 12 }}>
        <M size={50}>
          <Mark fg={C.paper} />
        </M>
        <Wordmark h={44} fg={C.paper} />
      </div>
      <div style={{ background: C.paper, height: 120, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 12, ["--sk-bg" as string]: C.paper }}>
        <WordWithSymbol h={64} Symbol={Mark} />
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: 14, marginTop: 12, background: C.surface, padding: 18 }}>
        <div style={{ width: 84, height: 84, borderRadius: 19, background: C.paper, display: "grid", placeItems: "center", ["--sk-bg" as string]: C.paper }}>
          <M size={60}>
            <Mark fg={C.ink} />
          </M>
        </div>
        <div style={{ width: 56, height: 56, borderRadius: 13, background: C.signal, display: "grid", placeItems: "center", ["--sk-bg" as string]: C.signal }}>
          <M size={40}>
            <Mark fg={C.ink} />
          </M>
        </div>
        {[32, 16].map((s) => (
          <div key={s} style={{ width: s, height: s, borderRadius: s * 0.22, background: C.paper, display: "grid", placeItems: "center", ["--sk-bg" as string]: C.paper }}>
            <M size={s * 0.74}>
              <Mark fg={C.ink} />
            </M>
          </div>
        ))}
        <span className="tb-mono" style={{ fontSize: 10, color: "#9A9A9A", marginLeft: "auto" }}>
          app · 32 · 16
        </span>
      </div>

      <div style={{ marginTop: 12, background: "#121212", border: "1px solid #232323", borderRadius: 14, padding: "10px 12px", display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 22, height: 22, borderRadius: 5, background: C.paper, display: "grid", placeItems: "center", ["--sk-bg" as string]: C.paper }}>
          <M size={16}>
            <Mark fg={C.ink} />
          </M>
        </div>
        <Wordmark h={18} fg={C.paper} />
        <span style={{ marginLeft: "auto", fontSize: 11, color: "#BABABA" }}>Features · Pricing · Docs</span>
        <span style={{ background: C.paper, color: C.ink, fontSize: 11, padding: "4px 10px", borderRadius: 99 }}>Download</span>
      </div>

      <div style={{ marginTop: 20 }}>
        <div className="tb-label" style={{ color: "#9A9A9A", marginBottom: 8 }}>
          Three meanings, one silhouette
        </div>
        {f.meanings.map((m, i) => (
          <div key={m} style={{ display: "flex", gap: 10, padding: "6px 0", borderBottom: "1px solid #232323", fontSize: 14 }}>
            <span className="tb-mono" style={{ color: C.signal, fontSize: 12 }}>
              0{i + 1}
            </span>
            {m}
          </div>
        ))}
        <div style={{ fontSize: 13, color: "#BABABA", marginTop: 12 }}>
          <b style={{ color: C.paper }}>Gestalt</b> — {f.gestalt}
        </div>
        <div style={{ fontSize: 13, color: "#BABABA", marginTop: 6 }}>
          <b style={{ color: C.paper }}>Feels</b> — {f.feel}
        </div>
      </div>
    </div>
  );
}

export default function Storyboard6() {
  return (
    <Board no="06" kicker="Finalists · on the Tempo brand" title="Pick the one that" accent="feels like Tempo." dark>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
        {finalists.map((f) => (
          <Column key={f.n} f={f} />
        ))}
      </div>
    </Board>
  );
}
