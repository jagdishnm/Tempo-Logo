// THE KIT, EXPLORED — five pieces in five brand colours. Their home position is a T.
// The same five pieces, never changed and never resized, rearrange into other things.
import { useEffect, useState, type CSSProperties } from "react";
import { Board, C } from "./ui";
import { Wordmark } from "./brand";

const COL = ["#9B3BF6", "#FFD55F", "#FF898C", "#A5E6C4", "#34BFFD"]; // lavender, mustard, salmon, kiwi, blueberry
type Pose = [number, number, number]; // x, y, rotation
type Layout = { name: string; line: string; p: [Pose, Pose, Pose, Pose, Pose] }; // circle, square, triangle, lines, quarter

const LAYOUTS: Layout[] = [
  { name: "T", line: "Home. The letter.", p: [[18, 20, 0], [50, 20, 0], [82, 20, 0], [50, 52, 0], [50, 84, 0]] },
  { name: "Face", line: "A round eye and a square eye.", p: [[26, 42, 0], [74, 42, 0], [50, 62, 90], [50, 12, 0], [50, 90, -45]] },
  { name: "Maker", line: "A person, mid‑stride.", p: [[50, 14, 0], [50, 46, 0], [84, 46, 0], [16, 46, 0], [50, 80, -45]] },
  { name: "Bird", line: "The weaver, the brand animal.", p: [[62, 26, 0], [34, 56, 45], [90, 26, 0], [8, 82, 0], [62, 60, 180]] },
  { name: "Ship", line: "Forward, with speed lines.", p: [[48, 16, 0], [48, 50, 0], [80, 50, 0], [14, 50, 0], [48, 84, 90]] },
  { name: "Canvas", line: "Pieces laid out on an artboard.", p: [[22, 30, 0], [50, 30, 0], [78, 30, 0], [36, 66, 0], [64, 66, 0]] },
];

function Piece({ i, fill }: { i: number; fill: string }) {
  if (i === 0) return <circle r="14" fill={fill} />;
  if (i === 1) return <rect x="-14" y="-14" width="28" height="28" fill={fill} />;
  if (i === 2) return <polygon points="-14,-14 14,0 -14,14" fill={fill} />;
  if (i === 3)
    return (
      <g fill={fill}>
        <rect x="-14" y="-14" width="28" height="6" />
        <rect x="-14" y="-3" width="18" height="6" />
        <rect x="-14" y="8" width="24" height="6" />
      </g>
    );
  return <path d="M-14 -14 H14 V14 A28 28 0 0 1 -14 -14 Z" fill={fill} />;
}

function Kit({ layout = LAYOUTS[0], size = 96, mono, live = false }: { layout?: Layout; size?: number; mono?: string; live?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="-6 -6 112 112" style={{ display: "block", overflow: "visible" }}>
      {layout.p.map(([x, y, r], i) => {
        const st: CSSProperties = { transform: `translate(${x}px, ${y}px) rotate(${r}deg)`, transition: live ? "transform 0.9s cubic-bezier(.7,0,.3,1)" : undefined };
        return (
          <g key={i} style={st}>
            <Piece i={i} fill={mono ?? COL[i]} />
          </g>
        );
      })}
    </svg>
  );
}

const Label = ({ t, dark = false }: { t: string; dark?: boolean }) => (
  <div className="tb-label" style={{ marginBottom: 12, color: dark ? "#9A9A9A" : C.muted }}>
    {t}
  </div>
);

export default function Storyboard21() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const h = setInterval(() => setI((v) => (v + 1) % LAYOUTS.length), 2200);
    return () => clearInterval(h);
  }, []);
  const now = LAYOUTS[i];

  return (
    <Board no="K" kicker="The Kit, explored · one idea pushed all the way" title="Five pieces. One T." accent="Everything else." dark>
      <div style={{ display: "grid", gridTemplateColumns: "560px 1fr", gap: 56, alignItems: "center" }}>
        <div style={{ background: "#0A0A0A", border: "1px solid #191919", height: 560, display: "grid", placeItems: "center", position: "relative" }}>
          <Kit layout={now} size={360} live />
          <div style={{ position: "absolute", left: 24, right: 24, bottom: 20, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: 30, letterSpacing: "-0.04em" }}>{now.name}</span>
            <span className="tb-serif" style={{ fontSize: 18, color: "#BABABA" }}>
              {now.line}
            </span>
          </div>
          <span className="tb-label" style={{ position: "absolute", left: 24, top: 18, color: "#787878" }}>
            Live · the same five pieces, rearranging
          </span>
        </div>
        <div>
          <p style={{ fontSize: 46, lineHeight: 1.05, letterSpacing: "-0.045em", fontWeight: 460 }}>
            The logo is not a drawing. It is a <span style={{ color: C.signal }}>kit of parts</span>, and the T is only the first thing it builds.
          </p>
          <div style={{ marginTop: 28 }}>
            {[
              ["Five pieces", "A circle, a square, a triangle, three lines of code and a curve: what a designer and an engineer reach for every day."],
              ["Five colours", "One Tempo brand colour each. Five letters in the name, too."],
              ["● ■ ▶", "Read the top row of the T on its own: record, stop, play. The controls that set a tempo."],
              ["Never redrawn", "The pieces only move and turn. Nothing is stretched or added, so everything it builds is still the logo."],
            ].map(([a, b]) => (
              <div key={a} style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: 16, padding: "13px 0", borderTop: "1px solid #232323", fontSize: 16, lineHeight: 1.45 }}>
                <span style={{ fontSize: 19 }}>{a}</span>
                <span style={{ color: "#BABABA" }}>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 48 }}>
        <Label t="What the kit builds" dark />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 16 }}>
          {LAYOUTS.map((l) => (
            <div key={l.name} style={{ border: "1px solid #191919", padding: 18 }}>
              <div style={{ height: 170, display: "grid", placeItems: "center" }}>
                <Kit layout={l} size={140} />
              </div>
              <div style={{ fontSize: 20, letterSpacing: "-0.03em", marginTop: 8 }}>{l.name}</div>
              <div style={{ fontSize: 13, color: "#9A9A9A", marginTop: 2 }}>{l.line}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 48 }}>
        <Label t="The logo itself" dark />
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1.2fr 1fr 1fr", gap: 16 }}>
          <div style={{ border: "1px solid #191919", height: 190, display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
            <Kit size={76} />
            <Wordmark h={60} fg={C.paper} />
          </div>
          <div style={{ background: C.paper, height: 190, display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
            <Kit size={76} />
            <Wordmark h={60} fg={C.ink} />
          </div>
          <div style={{ background: C.paper, height: 190, display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}>
            <Kit size={90} mono={C.ink} />
            <div style={{ background: C.night, padding: 10 }}>
              <Kit size={70} mono={C.paper} />
            </div>
          </div>
          <div style={{ border: "1px solid #191919", height: 190, padding: 20, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div className="tb-label" style={{ color: "#9A9A9A" }}>
              Sizes
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 16 }}>
              {[64, 40, 24, 16].map((s) => (
                <Kit key={s} size={s} />
              ))}
            </div>
            <div className="tb-mono" style={{ fontSize: 10, color: "#787878" }}>
              64 · 40 · 24 · 16 px
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 48 }}>
        <Label t="The pieces as a brand pattern" dark />
        <div style={{ background: "#0A0A0A", border: "1px solid #191919", height: 150, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", overflow: "hidden" }}>
          {Array.from({ length: 22 }, (_, k) => (
            <svg key={k} width="46" height="46" viewBox="-16 -16 32 32" style={{ transform: `rotate(${(k * 45) % 180}deg)` }}>
              <Piece i={(k * 3) % 5} fill={COL[(k * 3) % 5]} />
            </svg>
          ))}
        </div>
      </div>
    </Board>
  );
}
