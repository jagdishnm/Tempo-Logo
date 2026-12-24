import type { ComponentType } from "react";
import { Board, C } from "./ui";
import { Wordmark } from "./brand";
import { M } from "./marks2";
import { BraceT, BracketT, HandleT, IndentT, NibT, PixelT, PointerT, SplitT, type P5 } from "./marks5";

type X = { name: string; Mark: ComponentType<P5>; parts: [string, "t" | "d" | "c"][]; gestalt: string[]; v: "star" | "yes" };

const xs: X[] = [
  { name: "Bracket T", Mark: BracketT, parts: [["Letter T", "t"], ["Frame corners", "d"], ["Square brackets ] [", "c"], ["Text caret (the gap)", "c"]], gestalt: ["Closure", "Figure–ground", "Symmetry"], v: "star" },
  { name: "Brace T", Mark: BraceT, parts: [["Letter T", "t"], ["Dimension brace", "d"], ["Curly brace { on its side", "c"]], gestalt: ["Continuity", "Symmetry"], v: "star" },
  { name: "Handle T", Mark: HandleT, parts: [["Letter T", "t"], ["Bezier handle", "d"], ["I‑beam text cursor", "c"]], gestalt: ["Similarity", "Symmetry", "Continuity"], v: "star" },
  { name: "Nib T", Mark: NibT, parts: [["Letter T", "t"], ["Pen‑tool nib", "d"], ["Caret (the slit)", "c"]], gestalt: ["Figure–ground", "Closure"], v: "star" },
  { name: "Indent T", Mark: IndentT, parts: [["Letter T", "t"], ["Selected layer", "d"], ["Indented code block", "c"]], gestalt: ["Proximity", "Similarity", "Emergence"], v: "yes" },
  { name: "Split T", Mark: SplitT, parts: [["Letter T (the gap)", "t"], ["Design pane", "d"], ["Code pane", "c"]], gestalt: ["Figure–ground", "Common region"], v: "yes" },
  { name: "Pixel T", Mark: PixelT, parts: [["Letter T", "t"], ["Pixel steps, by hand", "d"], ["Smooth curve, by code", "c"]], gestalt: ["Similarity", "Continuity"], v: "yes" },
  { name: "Pointer T", Mark: PointerT, parts: [["Letter T", "t"], ["Pointer (cut out)", "d"], ["Set like code", "c"]], gestalt: ["Figure–ground"], v: "yes" },
];

const tone = { t: C.ink, d: C.accent, c: "#009A53" } as const;

export default function Storyboard9() {
  return (
    <Board no="05" kicker="Logo ideation 2.0 · the letter, design and code fused into one form" title="Letter T + design" accent="+ code.">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: 32, marginBottom: 28 }}>
        <div className="tb-serif" style={{ background: "#FFF4D7", padding: "16px 20px", fontSize: 22, lineHeight: 1.3 }}>
          “Not communicating the message. In the reference, the explorations tell the accurate story and use multiple design principles such as Gestalt.”
        </div>
        <div style={{ fontSize: 14, color: C.graphite, lineHeight: 1.5 }}>
          <b style={{ color: C.ink }}>The rule for this round.</b> Every mark must be readable three ways at once — as the{" "}
          <b style={{ color: tone.t }}>letter T</b>, as a <b style={{ color: tone.d }}>design sign</b> and as a <b style={{ color: tone.c }}>code sign</b> — and
          name the Gestalt principles that hold the three together.
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: C.line, border: `1px solid ${C.line}` }}>
        {xs.map((x) => (
          <div key={x.name} style={{ background: C.white, padding: 22, ["--sk-bg" as string]: C.white, position: "relative" }}>
            <span style={{ position: "absolute", right: 18, top: 16, fontSize: 18, color: x.v === "star" ? C.accent : "#009A53" }}>{x.v === "star" ? "★" : "✓"}</span>
            <div style={{ height: 190, display: "grid", placeItems: "center" }}>
              <M size={140}>
                <x.Mark />
              </M>
            </div>
            <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.03em" }}>{x.name}</div>
            <div style={{ marginTop: 8, fontSize: 14, lineHeight: 1.5 }}>
              {x.parts.map(([p, k], i) => (
                <div key={p} style={{ color: tone[k] }}>
                  {i === 0 ? "" : "+ "}
                  {p}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 10 }}>
              {x.gestalt.map((g) => (
                <span key={g} className="tb-mono" style={{ display: "inline-block", fontSize: 10, border: `1px solid ${C.mist}`, borderRadius: 99, padding: "3px 9px", marginRight: 5, marginBottom: 5 }}>
                  {g}
                </span>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.line}` }}>
              <M size={28}>
                <x.Mark />
              </M>
              <Wordmark h={24} />
              <span style={{ marginLeft: "auto", display: "flex", alignItems: "flex-end", gap: 6 }}>
                <M size={16}>
                  <x.Mark />
                </M>
              </span>
            </div>
          </div>
        ))}
      </div>
    </Board>
  );
}
