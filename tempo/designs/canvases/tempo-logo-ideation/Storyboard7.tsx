import { Board, C } from "./ui";
import { CurrentMark } from "./brand";
import { M } from "./marks2";
import { Schem } from "./marks3";

const rivals: { n: string; kind: string; built: string; move: string }[] = [
  { n: "Figma", kind: "Design canvas", built: "Five rounded shapes, five colours", move: "Made of the tool's own primitives. Colour is the idea." },
  { n: "Framer", kind: "Design → site", built: "One angular folded form", move: "A single geometric fold. Monochrome, sharp." },
  { n: "Sketch", kind: "Design canvas", built: "A faceted gem", move: "A metaphor for craft, not a letter." },
  { n: "Webflow", kind: "Visual dev", built: "A flowing W", move: "The letter itself is the gesture." },
  { n: "Vercel", kind: "Ship / deploy", built: "One triangle", move: "The simplest possible primitive, owned completely." },
  { n: "Linear", kind: "Issues", built: "A sphere cut by lines", move: "One form, one cut. Reads at any size." },
  { n: "Notion", kind: "Docs", built: "A block with an N", move: "The product's unit (a block) is the container." },
  { n: "Cursor", kind: "AI code editor", built: "A faceted solid", move: "Abstract volume, no letter at all." },
];

const lessons: [string, string][] = [
  ["One constructive move", "A triangle. A fold. A cut sphere. None of them is “a letter plus a prop” — which is exactly what my last three finalists were."],
  ["Made of the product's material", "Figma is built from its shapes, Notion from its block. The mark should be made of what Tempo is made of: a canvas and code."],
  ["Colour is all‑in or absent", "Figma makes colour the idea; almost everyone else is strictly monochrome. Tempo has five token colours it never uses in the logo."],
  ["Own a silhouette, not a container", "Every strong mark survives without a rounded square around it. Today's Tempo symbol does not."],
];

// x: 0 = letter‑based → 1 = abstract symbol · y: 0 = monochrome → 1 = colour is the idea
const map: [string, number, number][] = [
  ["Figma", 0.42, 0.92],
  ["Framer", 0.2, 0.1],
  ["Webflow", 0.08, 0.38],
  ["Notion", 0.14, 0.06],
  ["Sketch", 0.82, 0.62],
  ["Linear", 0.86, 0.2],
  ["Vercel", 0.94, 0.05],
  ["Cursor", 0.78, 0.08],
];

export default function Storyboard7() {
  return (
    <Board no="07" kicker="Competitor landscape · how the category builds a mark" title="What the best ones" accent="actually do.">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: C.line, border: `1px solid ${C.line}`, ["--sk-bg" as string]: C.white }}>
        {rivals.map((r) => {
          const S = Schem[r.n];
          return (
            <div key={r.n} style={{ background: C.white, padding: 20, display: "grid", gridTemplateColumns: "84px 1fr", gap: 16, alignItems: "center" }}>
              <M size={84}>
                <S />
              </M>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em" }}>{r.n}</span>
                  <span className="tb-mono" style={{ fontSize: 10, color: C.muted }}>
                    {r.kind}
                  </span>
                </div>
                <div style={{ fontSize: 13, color: C.graphite, marginTop: 4 }}>{r.built}</div>
                <div className="tb-serif" style={{ fontSize: 15, color: C.accent, marginTop: 6, lineHeight: 1.25 }}>
                  {r.move}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <p className="tb-mono" style={{ fontSize: 11, color: C.muted, marginTop: 8 }}>
        Grey marks are simplified schematics drawn from memory for analysis — not the companies' actual logo artwork.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 520px", gap: 48, marginTop: 36 }}>
        <div>
          <div className="tb-label" style={{ marginBottom: 12 }}>
            Four lessons
          </div>
          {lessons.map(([h, b], i) => (
            <div key={h} style={{ display: "grid", gridTemplateColumns: "36px 250px 1fr", padding: "14px 0", borderTop: `1px solid ${C.line}`, alignItems: "baseline" }}>
              <span className="tb-mono" style={{ fontSize: 12, color: C.accent }}>
                0{i + 1}
              </span>
              <span style={{ fontSize: 19, fontWeight: 600, letterSpacing: "-0.02em" }}>{h}</span>
              <span style={{ fontSize: 14, lineHeight: 1.5, color: C.graphite }}>{b}</span>
            </div>
          ))}
          <div style={{ marginTop: 24, background: C.night, color: C.paper, padding: 24 }}>
            <div className="tb-label" style={{ color: "#9A9A9A" }}>
              The open space
            </div>
            <p style={{ fontSize: 24, lineHeight: 1.25, letterSpacing: "-0.02em", marginTop: 10 }}>
              No one in the category shows <span style={{ color: C.signal }}>design and code in the same mark</span>. Design tools draw shapes; code tools draw
              solids. Tempo is the only one that can honestly draw both.
            </p>
          </div>
        </div>

        <div>
          <div className="tb-label" style={{ marginBottom: 12 }}>
            Positioning map
          </div>
          <div style={{ position: "relative", height: 420, background: C.white, border: `1px solid ${C.line}` }}>
            <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: C.line }} />
            <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, background: C.line }} />
            {map.map(([n, x, y]) => (
              <div key={n} style={{ position: "absolute", left: `${6 + x * 80}%`, bottom: `${8 + y * 78}%`, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 9, height: 9, borderRadius: 9, background: C.graphite }} />
                <span style={{ fontSize: 13 }}>{n}</span>
              </div>
            ))}
            <div style={{ position: "absolute", left: "12%", bottom: "20%", display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ background: C.ink, borderRadius: 4, padding: 2, display: "block" }}>
                <CurrentMark size={16} fg={C.paper} />
              </span>
              <span style={{ fontSize: 13, fontWeight: 600 }}>Tempo today</span>
            </div>
            <div style={{ position: "absolute", left: "44%", bottom: "44%", width: 130, height: 96, border: `1.5px dashed ${C.accent}`, background: "rgba(130,10,244,.05)", display: "grid", placeItems: "center", textAlign: "center", fontSize: 12, color: C.accent, fontWeight: 600 }}>
              open space:
              <br />a letter built from
              <br />
              the product
            </div>
            <span className="tb-label" style={{ position: "absolute", left: 10, bottom: 8 }}>
              letter‑based
            </span>
            <span className="tb-label" style={{ position: "absolute", right: 10, bottom: 8 }}>
              abstract symbol
            </span>
            <span className="tb-label" style={{ position: "absolute", left: 10, top: 8 }}>
              colour is the idea ↑ · monochrome ↓
            </span>
          </div>
        </div>
      </div>
    </Board>
  );
}
