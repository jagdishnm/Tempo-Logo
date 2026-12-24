import type { CSSProperties } from "react";
import { Board, C } from "./ui";
import { M } from "./marks2";
import { horizon2, Lockup2 } from "./Concept2";
import { concepts2 } from "./concepts2";

const criteria = ["Tells “design with code”", "Gestalt at work", "First‑glance feeling", "Simplicity", "Holds at 16 px", "Distinctive"];
// My own assessment, 1–5.
const scores: Record<number, number[]> = { 1: [5, 5, 5, 4, 3, 4], 2: [4, 4, 4, 5, 4, 3], 3: [4, 4, 4, 2, 2, 3], 4: [4, 4, 4, 5, 5, 3] };
const watch: Record<number, string> = {
  1: "The eyes are small at 16 px; the favicon may need them enlarged.",
  2: "Without colour it can read as a lowercase i under a bar.",
  3: "Multi‑colour shapes are Figma's territory, and it is the busiest mark at small sizes.",
  4: "No letter T, and a square split by an S‑curve needs a trademark check.",
};
const bg = (c: string): CSSProperties => ({ background: c, ["--sk-bg" as string]: c });

export default function Storyboard19() {
  return (
    <Board no="13" kicker="Final concepts · side by side" title="Four concepts," accent="one decision." dark>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
        {concepts2.map((c) => (
          <div key={c.n}>
            <div className="tb-mono" style={{ fontSize: 11, color: "#9A9A9A" }}>
              CONCEPT {c.n}
            </div>
            <div style={{ fontSize: 28, fontWeight: 480, letterSpacing: "-0.05em", marginTop: 4 }}>{c.title.replace(":", "")}</div>
            <div style={{ ...bg("#010101"), background: horizon2, height: 250, display: "grid", placeItems: "center", marginTop: 14, border: "1px solid #191919" }}>
              <M size={150}>
                <c.Mark fg={C.paper} a={C.signal} />
              </M>
            </div>
            <div style={{ ...bg("#0A0A0A"), border: "1px solid #191919", height: 92, display: "grid", placeItems: "center", marginTop: 12 }}>
              <Lockup2 Mark={c.Mark} h={34} fg={C.paper} a={C.signal} />
            </div>
            <div style={{ ...bg(C.paper), height: 92, display: "grid", placeItems: "center", marginTop: 12 }}>
              <Lockup2 Mark={c.Mark} h={34} />
            </div>
            <div className="tb-serif" style={{ fontSize: 19, color: C.signal, marginTop: 14 }}>
              {c.feeling}
            </div>
            <div style={{ fontSize: 13, color: "#BABABA", marginTop: 6, lineHeight: 1.45 }}>
              <b style={{ color: C.salmon }}>Watch</b> — {watch[c.n]}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 36, border: "1px solid #232323" }}>
        <div style={{ display: "grid", gridTemplateColumns: `240px repeat(${criteria.length}, 1fr) 80px`, padding: "14px 20px", borderBottom: "1px solid #232323", alignItems: "end" }}>
          <span className="tb-label" style={{ color: "#9A9A9A" }}>
            Assessment (1–5)
          </span>
          {criteria.map((k) => (
            <span key={k} className="tb-label" style={{ color: "#9A9A9A", fontSize: 10, textAlign: "center" }}>
              {k}
            </span>
          ))}
          <span className="tb-label" style={{ color: "#9A9A9A", textAlign: "center" }}>
            /30
          </span>
        </div>
        {concepts2.map((c) => {
          const s = scores[c.n];
          const total = s.reduce((a, b) => a + b, 0);
          const best = c.n === 1;
          return (
            <div key={c.n} style={{ display: "grid", gridTemplateColumns: `240px repeat(${criteria.length}, 1fr) 80px`, padding: "12px 20px", borderBottom: "1px solid #191919", alignItems: "center", background: best ? "#121212" : undefined }}>
              <span style={{ fontSize: 17 }}>
                {best ? "★ " : ""}
                {c.title.replace(":", "")}
              </span>
              {s.map((v, i) => (
                <span key={i} style={{ textAlign: "center" }}>
                  <span
                    className="tb-mono"
                    style={{ display: "inline-grid", placeItems: "center", width: 28, height: 28, borderRadius: 99, fontSize: 12, background: v >= 5 ? C.signal : v === 4 ? "#565656" : "#232323", color: v >= 5 ? C.ink : C.paper }}
                  >
                    {v}
                  </span>
                </span>
              ))}
              <span style={{ textAlign: "center", fontSize: 22, color: best ? C.signal : C.paper }}>{total}</span>
            </div>
          );
        })}
      </div>
      <p style={{ fontSize: 15, color: "#BABABA", marginTop: 16, maxWidth: 900, lineHeight: 1.5 }}>
        Recommendation: <b style={{ color: C.paper }}>Two Ways of Seeing</b>. It is the only concept that is a letter, a human face and the “design with code” message in one
        shape, and its Gestalt does the most work with the fewest parts. The scores are my own judgement, not test results.
      </p>
    </Board>
  );
}
