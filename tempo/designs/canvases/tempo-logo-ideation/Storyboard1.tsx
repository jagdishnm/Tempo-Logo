import { Board, C } from "./ui";

const ethos = [
  "design with code",
  "The only canvas that works directly with production code",
  "Use the design system already in your codebase",
  "Control every pixel by hand",
  "You don't have to choose between designer and engineer",
  "Designers should review PRs too",
];

const attrs: { k: string; from: string; cues: string[]; motif: string }[] = [
  { k: "Bridge", from: "designer ↔ engineer", cues: ["two halves, one form", "fusion · overlap", "pointer + I‑beam"], motif: "Designer × Engineer" },
  { k: "Canvas", from: "control every pixel", cues: ["selection handles", "bounding box · closure", "direct manipulation"], motif: "Selection" },
  { k: "Code", from: "production code", cues: ["text cursor (I‑beam)", "components · layers", "precision · truth"], motif: "I‑beam" },
  { k: "Tempo", from: "the name itself", cues: ["timeline · playhead", "beats · 4/4 bar", "visual depiction of time"], motif: "Playhead" },
  { k: "Ship", from: "review PRs · merge", cues: ["branches merging", "run / play · forward", "momentum"], motif: "Merge · Run" },
  { k: "Together", from: "multiplayer canvas", cues: ["radial repetition", "human element", "ensemble in sync"], motif: "Ensemble" },
];

const pills = ["Fluent", "Precise", "Fearless", "Collaborative", "Crafted", "In motion"];

export default function Storyboard1() {
  return (
    <Board no="01" kicker="Logo attributes · from Tempo's ethos" title="What must the T" accent="carry?">
      <div style={{ display: "grid", gridTemplateColumns: "360px 1fr", gap: 48 }}>
        <div>
          <div className="tb-label" style={{ marginBottom: 14 }}>
            Ethos · straight from tempo.new
          </div>
          {ethos.map((e, i) => (
            <p
              key={e}
              className={i === 0 ? "" : "tb-serif"}
              style={{
                fontSize: i === 0 ? 44 : 22,
                fontWeight: i === 0 ? 480 : 400,
                letterSpacing: i === 0 ? "-0.05em" : "-0.01em",
                lineHeight: 1.15,
                padding: "12px 0",
                borderBottom: `1px solid ${C.line}`,
              }}
            >
              {i === 0 ? e : `“${e}”`}
            </p>
          ))}
          <div style={{ marginTop: 28, background: C.night, color: C.paper, padding: 24 }}>
            <div className="tb-label" style={{ color: "#9A9A9A" }}>
              The insight
            </div>
            <p style={{ fontSize: 22, lineHeight: 1.25, marginTop: 10, letterSpacing: "-0.02em" }}>
              Tempo is where <span style={{ color: C.signal }}>design and code stop taking turns</span> and start moving at one pace. The T should be a
              meeting point — not just a letter.
            </p>
          </div>
        </div>

        <div>
          <div className="tb-label" style={{ marginBottom: 14 }}>
            Attribute → visual cues
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {attrs.map((a) => (
              <div key={a.k} style={{ background: C.white, border: `1px solid ${C.line}`, padding: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ background: "#EEEEEE", padding: "4px 10px", fontSize: 15, fontWeight: 600 }}>{a.k}</span>
                  <span className="tb-mono" style={{ fontSize: 10, color: C.muted }}>
                    {a.from}
                  </span>
                </div>
                <div style={{ marginTop: 14 }}>
                  {a.cues.map((c) => (
                    <div key={c} style={{ fontSize: 15, padding: "5px 0", color: C.graphite }}>
                      {c}
                    </div>
                  ))}
                </div>
                <div className="tb-serif" style={{ marginTop: 10, fontSize: 18, color: C.accent }}>
                  → {a.motif}
                </div>
              </div>
            ))}
          </div>

          <div className="tb-label" style={{ marginTop: 36, marginBottom: 14 }}>
            Ideation map · letter T × attribute
          </div>
          <div style={{ background: C.white, border: `1px solid ${C.line}`, padding: 24, display: "grid", gridTemplateColumns: "160px repeat(4, 1fr)", rowGap: 12, columnGap: 12, fontSize: 13 }}>
            <span />
            {["Letter T", "Negative space", "Repetition", "Wordmark"].map((h) => (
              <span key={h} className="tb-label">
                {h}
              </span>
            ))}
            {[
              ["Designer × Engineer", "I‑beam minus foot = T", "pointer inside the stem", "two cursors", "Tempo| (live cursor)"],
              ["Canvas", "T + 4 handles", "implied bounding box", "drag to resize", "Temp[o] selected"],
              ["Tempo", "T = playhead", "beats in the crossbar", "timeline tracks", "crossbar = timeline"],
              ["Ship", "T = merge of 2 branches", "play hidden in stem", "tuning fork", "T → symbol swap"],
              ["Together", "T as person", "split T, two halves", "radial Ts", "—"],
            ].map((row) => (
              <div key={row[0]} style={{ display: "contents" }}>
                {row.map((cell, j) => (
                  <span key={cell + j} style={{ fontWeight: j === 0 ? 600 : 400, color: j === 0 ? C.ink : C.graphite, borderTop: `1px solid ${C.line}`, paddingTop: 10 }}>
                    {cell}
                  </span>
                ))}
              </div>
            ))}
          </div>

          <div style={{ marginTop: 28, display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            {pills.map((p) => (
              <span key={p} style={{ background: "#D4F2E1", border: "1px solid #A5E6C4", padding: "8px 18px", borderRadius: 999, fontSize: 18, fontWeight: 600 }}>
                {p}
              </span>
            ))}
            <span className="tb-mono" style={{ fontSize: 11, color: C.muted, marginLeft: 8 }}>
              ← attributes the mark must express
            </span>
          </div>
        </div>
      </div>
    </Board>
  );
}
