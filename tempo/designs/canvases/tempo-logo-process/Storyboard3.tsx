import type { ComponentType, ReactNode } from "react";
import { Board, C } from "./ui";
import { M, Sketch } from "./marks2";
import {
  Downbeat,
  DownbeatLine,
  DownbeatRings,
  Formation,
  FormationThree,
  InStroke,
  InStrokeFlat,
  SceneConductor,
  SceneCrew,
  SceneFlock,
  SceneLoom,
  Weave,
  WeaveDiamond,
  WeaveRound,
  type MP,
} from "./marks4";

const attrs: [string, string[]][] = [
  ["Pace", ["Beat", "Interval", "Accent", "Count‑in"]],
  ["Sync", ["Unison", "Alignment", "Same angle", "Formation"]],
  ["Real", ["Material", "Woven", "Built", "Structure"]],
  ["Bridge", ["Interlace", "Over and under", "Two into one"]],
  ["Craft", ["By hand", "Precision", "Detail"]],
  ["Momentum", ["Direction", "Lead", "Forward"]],
];

const colours: [string, string, number, string][] = [
  ["Night", "#010101", 50, C.paper],
  ["Cream", "#F4F1EA", 30, C.ink],
  ["Mint", "#A5E6C4", 12, C.ink],
  ["Lavender", "#9B3BF6", 8, C.paper],
];

type Alt = { Mark: ComponentType<MP>; cap: string; v: "star" | "yes" | "no" };
const rows: { n: string; scene: ReactNode; where: string; fact: string; alts: Alt[] }[] = [
  {
    n: "1",
    scene: <SceneConductor />,
    where: "A conductor's hand",
    fact: "Four points in the air set the tempo: down, left, right, up. Beat one — the downbeat — is the strongest.",
    alts: [
      { Mark: DownbeatLine, cap: "beats + gesture line", v: "yes" },
      { Mark: Downbeat, cap: "beats only, sized by stress", v: "star" },
      { Mark: DownbeatRings, cap: "weak beats as rings", v: "no" },
    ],
  },
  {
    n: "2",
    scene: <SceneLoom />,
    where: "A loom · the weaver bird's nest",
    fact: "Warp and weft: two sets of threads going over and under each other become one fabric.",
    alts: [
      { Mark: Weave, cap: "2 × 2 weave = “#”", v: "star" },
      { Mark: WeaveRound, cap: "rounded strands · too close to Slack", v: "no" },
      { Mark: WeaveDiamond, cap: "turned 45°", v: "no" },
    ],
  },
  {
    n: "3",
    scene: <SceneCrew />,
    where: "A rowing crew, from above",
    fact: "One shell, oars alternating sides, every blade at the same angle. The stroke rate is the crew's tempo.",
    alts: [
      { Mark: InStroke, cap: "shell + four oars", v: "star" },
      { Mark: InStrokeFlat, cap: "flattened: reads as code lines", v: "yes" },
    ],
  },
  {
    n: "4",
    scene: <SceneFlock />,
    where: "Geese in formation, from above",
    fact: "The V lets the flock fly further together, and the birds take turns at the front.",
    alts: [
      { Mark: Formation, cap: "five cursors, pointer angle", v: "star" },
      { Mark: FormationThree, cap: "three, upright", v: "no" },
    ],
  },
];

export default function Storyboard3() {
  return (
    <Board no="04" kicker="Phase 3 · Logo directions — attributes → inspiration → ideation" title="Where does tempo happen" accent="in the real world?">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 40 }}>
        <div>
          <div className="tb-label" style={{ marginBottom: 12 }}>
            Logo attributes → visual words
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 10 }}>
            {attrs.map(([k, ws]) => (
              <div key={k} style={{ background: "#EEEEEE", padding: 14 }}>
                <span style={{ background: "#D4D4D4", padding: "3px 9px", fontSize: 14, fontWeight: 600 }}>{k}</span>
                <div style={{ marginTop: 10 }}>
                  {ws.map((w) => (
                    <div key={w} style={{ fontSize: 14, color: C.graphite, padding: "2px 0" }}>
                      {w}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="tb-label" style={{ marginBottom: 12 }}>
            Selected proportion of brand colours
          </div>
          <div style={{ display: "flex", height: 96 }}>
            {colours.map(([n, hex, w, fg]) => (
              <div key={n} style={{ flex: w, background: hex, color: fg, padding: 8, fontSize: 11, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <span>{n}</span>
                <span className="tb-mono">{w}%</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 13, color: C.muted, marginTop: 8 }}>Existing tempo.new colours, unchanged.</p>
        </div>
      </div>

      <div className="tb-label" style={{ marginTop: 36, marginBottom: 4 }}>
        Logo ideation · inspiration → abstraction → variations
      </div>
      {rows.map((r) => (
        <div key={r.n} style={{ display: "grid", gridTemplateColumns: "250px 230px 40px 1fr", alignItems: "center", borderTop: `1px solid ${C.line}`, padding: "18px 0" }}>
          <div style={{ paddingRight: 20 }}>
            <div className="tb-mono" style={{ fontSize: 11, color: C.muted }}>
              INSPIRATION {r.n}
            </div>
            <div style={{ fontSize: 23, fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1.1, marginTop: 6 }}>{r.where}</div>
            <p className="tb-serif" style={{ fontSize: 16, color: C.accent, marginTop: 8, lineHeight: 1.3 }}>
              {r.fact}
            </p>
          </div>
          <div style={{ background: C.white, border: `1px solid ${C.line}`, height: 210, display: "grid", placeItems: "center" }}>
            <M size={170}>{r.scene}</M>
          </div>
          <div style={{ textAlign: "center", fontSize: 26, color: C.muted }}>→</div>
          <div style={{ display: "flex", gap: 4 }}>
            {r.alts.map((a) => (
              <Sketch key={a.cap} w={270} caption={a.cap} verdict={a.v}>
                <a.Mark />
              </Sketch>
            ))}
          </div>
        </div>
      ))}
      <p className="tb-mono" style={{ fontSize: 11, color: C.muted, marginTop: 6 }}>
        Scene drawings are simple line diagrams standing in for inspiration photographs.
      </p>
    </Board>
  );
}
