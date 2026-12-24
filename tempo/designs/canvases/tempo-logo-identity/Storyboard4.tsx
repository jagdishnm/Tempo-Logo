import { Board, C } from "./ui";

const criteria = [
  "Originality",
  "Memorability",
  "Emotional resonance",
  "Simplicity",
  "Distinctiveness",
  "Typographic quality",
  "Scalability (16px)",
  "Relevance to TEMPO",
  "Versatility",
  "Longevity",
];

const rows: { name: string; s: number[]; verdict: string; tone: "win" | "alt" | "no" }[] = [
  { name: "The Swing", s: [5, 5, 5, 5, 4, 4, 5, 5, 5, 5], verdict: "Primary — letter, gesture and metaphor in one shape", tone: "win" },
  { name: "Accelerando", s: [4, 4, 4, 5, 3, 4, 3, 5, 4, 4], verdict: "Secondary graphic device — patterns, dividers, loaders", tone: "alt" },
  { name: "Four‑Four", s: [5, 4, 4, 4, 4, 3, 4, 4, 4, 4], verdict: "Motion system — beat indicator & loading state", tone: "alt" },
  { name: "Count‑In", s: [3, 4, 4, 5, 2, 3, 4, 4, 4, 4], verdict: "Dot‑grid space is crowded", tone: "no" },
  { name: "The Rest", s: [3, 3, 3, 5, 2, 4, 5, 3, 4, 4], verdict: "Too quiet — idea needs explaining", tone: "no" },
  { name: "Level E", s: [3, 3, 3, 4, 2, 4, 2, 3, 3, 3], verdict: "Hamburger‑icon confusion at small sizes", tone: "no" },
  { name: "Off‑Beat", s: [3, 3, 3, 5, 2, 3, 4, 3, 3, 3], verdict: "Reads as “10” / “Io”", tone: "no" },
  { name: "Swing Wordmark", s: [4, 3, 5, 3, 3, 5, 1, 4, 3, 3], verdict: "Lovely in editorial; no favicon", tone: "no" },
  { name: "Sweep", s: [1, 2, 2, 4, 1, 2, 4, 3, 3, 2], verdict: "Wi‑Fi association — killed", tone: "no" },
];

function Dot({ v }: { v: number }) {
  const bg = v >= 5 ? C.ink : v === 4 ? C.graphite : v === 3 ? "#9A9A9A" : v === 2 ? C.mist : "#FFC4C5";
  return (
    <span
      className="tb-mono"
      style={{ display: "inline-grid", placeItems: "center", width: 30, height: 30, borderRadius: 99, background: bg, color: v >= 4 ? C.paper : C.ink, fontSize: 12 }}
    >
      {v}
    </span>
  );
}

export default function Storyboard4() {
  return (
    <Board no="04" kicker="Critical evaluation" title="Kill your" accent="darlings.">
      <div style={{ background: C.white, border: `1px solid ${C.line}` }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `170px repeat(${criteria.length}, 1fr) 70px 300px`,
            alignItems: "end",
            padding: "20px 24px",
            borderBottom: `1px solid ${C.line}`,
          }}
        >
          <span className="tb-label">Concept</span>
          {criteria.map((c, i) => (
            <span key={c} className="tb-label" style={{ fontSize: 10, textAlign: "center", lineHeight: 1.3 }}>
              {i + 1}
              <br />
              {c}
            </span>
          ))}
          <span className="tb-label" style={{ textAlign: "center" }}>
            /50
          </span>
          <span className="tb-label">Verdict</span>
        </div>
        {rows.map((r) => {
          const total = r.s.reduce((a, b) => a + b, 0);
          return (
            <div
              key={r.name}
              style={{
                display: "grid",
                gridTemplateColumns: `170px repeat(${criteria.length}, 1fr) 70px 300px`,
                alignItems: "center",
                padding: "14px 24px",
                borderBottom: `1px solid ${C.line}`,
                background: r.tone === "win" ? "#F2E6FD" : undefined,
              }}
            >
              <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: "-0.02em" }}>{r.name}</span>
              {r.s.map((v, i) => (
                <span key={i} style={{ textAlign: "center" }}>
                  <Dot v={v} />
                </span>
              ))}
              <span style={{ textAlign: "center", fontSize: 22, fontWeight: 600, color: r.tone === "win" ? C.accent : C.ink }}>{total}</span>
              <span style={{ fontSize: 13, color: r.tone === "no" ? C.muted : C.ink, fontWeight: r.tone === "no" ? 400 : 500 }}>
                {r.tone === "win" ? "★ " : r.tone === "alt" ? "◆ " : "— "}
                {r.verdict}
              </span>
            </div>
          );
        })}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginTop: 32 }}>
        {[
          ["Why The Swing wins", "It is the only concept that is simultaneously a letter (T), an object (pendulum) and a feeling (momentum). It survives 16px because its idea is one silhouette, not a pattern."],
          ["What we keep from the others", "Accelerando becomes the brand's rhythm device (dividers, charts, patterns). Four‑Four becomes the motion language for loaders and beat indicators."],
          ["Distinctiveness check", "Most T monograms are symmetrical and static; a deliberately off‑axis stem with a weighted terminal sets this one apart. Confirm with a formal trademark search before adoption."],
        ].map(([h, b]) => (
          <div key={h} style={{ borderTop: `2px solid ${C.ink}`, paddingTop: 14 }}>
            <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>{h}</div>
            <p style={{ fontSize: 14, lineHeight: 1.55, color: C.graphite }}>{b}</p>
          </div>
        ))}
      </div>
    </Board>
  );
}
