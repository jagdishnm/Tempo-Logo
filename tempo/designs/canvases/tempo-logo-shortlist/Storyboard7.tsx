// THE TEAM — three options side by side, for a choice. Each shows the mark, then the app icon at three sizes.
import type { ReactNode } from "react";
import { BirdSolidArt, K, PairArt, SkeinArt } from "./shared";

type Art = (a: string, b: string) => ReactNode;
const OPTIONS: { key: string; name: string; line: string; art: Art }[] = [
  { key: "A", name: "Skein", line: "Five birds flying in a V, the leader at the point.", art: (a, b) => <SkeinArt a={a} b={b} /> },
  { key: "B", name: "Pair", line: "Two birds flying together, one just behind the other.", art: (a, b) => <PairArt a={a} b={b} /> },
  { key: "C", name: "Bird", line: "One bird, two wings in two colours: each wing a craft.", art: (a, b) => <BirdSolidArt a={a} b={b} /> },
];

function Tile({ size, art }: { size: number; art: Art }) {
  return (
    <div style={{ width: size, height: size, borderRadius: size * 0.225, overflow: "hidden", flex: "none", background: "linear-gradient(180deg, #232323 0%, #0E0E0E 100%)", boxShadow: `inset 0 0 0 ${Math.max(0.5, size / 160)}px rgba(255,255,255,.14)` }}>
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}>
        <g transform="translate(50 50) scale(0.8) translate(-50 -50)">{art("#F4F1EA", "#B46CF8")}</g>
      </svg>
    </div>
  );
}

export default function Storyboard7() {
  return (
    <div className="ts" style={{ width: 1400, height: 860, background: K.deep, color: K.cream }}>
      <div style={{ position: "absolute", left: 60, top: 56 }}>
        <div className="label" style={{ color: K.g500 }}>
          5 / 5 · pick one
        </div>
        <div style={{ fontSize: 76, letterSpacing: "-0.06em", lineHeight: 0.95, fontWeight: 460, marginTop: 12 }}>The team</div>
        <p className="serif" style={{ fontSize: 24, marginTop: 14 }}>
          Three ways to say people moving together, with no cursor. Which one is it?
        </p>
      </div>

      <div style={{ position: "absolute", left: 60, right: 60, top: 290, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        {OPTIONS.map((o) => (
          <div key={o.key} style={{ background: K.surface, padding: 26, height: 500, position: "relative" }}>
            <div className="mono" style={{ fontSize: 12, color: K.g500 }}>
              option {o.key}
            </div>
            <svg width="250" height="250" viewBox="0 0 100 100" style={{ display: "block", margin: "14px auto 0" }}>
              {o.art("#F4F1EA", "#B46CF8")}
            </svg>
            <div style={{ position: "absolute", left: 26, right: 26, bottom: 26 }}>
              <div style={{ fontSize: 30, letterSpacing: "-0.04em" }}>{o.name}</div>
              <p style={{ fontSize: 14, lineHeight: 1.45, color: K.g400, marginTop: 6, minHeight: 42 }}>{o.line}</p>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 12, marginTop: 14 }}>
                <Tile size={84} art={o.art} />
                <Tile size={40} art={o.art} />
                <Tile size={20} art={o.art} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
