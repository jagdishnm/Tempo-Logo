import { Board, C } from "./ui";

// Visualising the synthesis — keywords. Attribute circles branch into the visual cues
// that every sketch on the next sheet is labelled with.
type N = { k: string; x: number; y: number; r: number; cues: [string, number, number][] };
const nodes: N[] = [
  { k: "Rhythm", x: 210, y: 150, r: 66, cues: [["Beat", -150, 60], ["Blink", -40, 150], ["Clap", 90, 140], ["Count‑in", 150, 20]] },
  { k: "Together", x: 640, y: 120, r: 74, cues: [["Two people", -140, 110], ["Facing each other", 10, 150], ["One table", 160, 90], ["High‑five", 170, -40]] },
  { k: "Human", x: 1180, y: 150, r: 70, cues: [["Face", -150, 40], ["Eyes", -90, 140], ["Gesture", 60, 150], ["Open arms", 160, 50]] },
  { k: "Canvas", x: 250, y: 500, r: 66, cues: [["Frame", -150, -40], ["Handles", -130, 80], ["Top view", 30, 130], ["Cursor", 160, 60]] },
  { k: "Code", x: 730, y: 520, r: 60, cues: [["Brackets [ ]", -150, 50], ["Caret |", -10, 125], ["Typed characters", 160, 70]] },
  { k: "Craft", x: 1190, y: 500, r: 64, cues: [["By hand", -150, 30], ["Framing fingers", -60, 130], ["Pen", 120, 110], ["Every pixel", 165, -10]] },
];

export default function Storyboard13() {
  return (
    <Board no="03" kicker="Logo directions · visualising the synthesis — keywords" title="Six keywords," accent="twenty‑three cues.">
      <div style={{ position: "relative", height: 700, background: C.white, border: `1px solid ${C.line}` }}>
        <svg width="1472" height="700" viewBox="0 0 1472 700" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <marker id="kwarrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0 0 L8 4 L0 8 Z" fill="#3A3A3A" />
            </marker>
          </defs>
          {nodes.map((n) =>
            n.cues.map(([t, dx, dy]) => {
              const d = Math.hypot(dx, dy);
              const sx = n.x + (dx / d) * n.r;
              const sy = n.y + (dy / d) * n.r;
              const ex = n.x + dx - (dx / d) * 34;
              const ey = n.y + dy - (dy / d) * 26;
              return (
                <path
                  key={n.k + t}
                  d={`M${sx} ${sy} Q${(sx + ex) / 2 + dy * 0.12} ${(sy + ey) / 2 - dx * 0.12} ${ex} ${ey}`}
                  fill="none"
                  stroke="#3A3A3A"
                  strokeWidth="1.4"
                  markerEnd="url(#kwarrow)"
                />
              );
            }),
          )}
        </svg>
        {nodes.map((n) => (
          <div key={n.k}>
            <div
              style={{
                position: "absolute",
                left: n.x - n.r,
                top: n.y - n.r,
                width: n.r * 2,
                height: n.r * 2,
                borderRadius: 999,
                background: C.violet,
                color: C.white,
                display: "grid",
                placeItems: "center",
                fontSize: n.r > 68 ? 26 : 22,
                letterSpacing: "-0.02em",
              }}
            >
              {n.k}
            </div>
            {n.cues.map(([t, dx, dy]) => (
              <div
                key={t}
                style={{
                  position: "absolute",
                  left: n.x + dx,
                  top: n.y + dy,
                  transform: "translate(-50%, -50%)",
                  background: "#FFEAAF",
                  padding: "9px 12px",
                  fontSize: 15,
                  whiteSpace: "nowrap",
                  boxShadow: "0 2px 0 rgba(1,1,1,.08)",
                }}
              >
                {t}
              </div>
            ))}
          </div>
        ))}
      </div>
      <p style={{ fontSize: 15, color: C.graphite, marginTop: 14, maxWidth: 900, lineHeight: 1.5 }}>
        Every mark on the next sheet is made by combining the letter T with two or three of these cues — and at least one of them is always human. That
        is the rule the earlier rounds were missing.
      </p>
    </Board>
  );
}
