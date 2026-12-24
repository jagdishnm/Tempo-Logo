// THE KIT — laid out as an assembly sheet: the five parts, added up, and the same five rearranged.
import { useEffect, useState } from "react";
import { Wordmark } from "./brand";
import { Head, IconRow } from "./Text";
import { K, KIT, KIT_NAMES, KitPiece, kit, Mark } from "./shared";

type Pose = [number, number, number];
const HOME: Pose[] = [[18, 20, 0], [50, 20, 0], [82, 20, 0], [50, 52, 0], [50, 84, 0]];
const MAKER: Pose[] = [[50, 14, 0], [50, 46, 0], [84, 46, 0], [16, 46, 0], [50, 80, -45]];

export default function Storyboard4() {
  const [alt, setAlt] = useState(false);
  useEffect(() => {
    const h = setInterval(() => setAlt((v) => !v), 2400);
    return () => clearInterval(h);
  }, []);
  const pose = alt ? MAKER : HOME;

  return (
    <div className="ts" style={{ width: 1400, height: 860, background: K.cream, color: K.ink }}>
      <Head n={3} name="The Kit" line="Five parts, one T." why="it works like the product: a letter built from real parts, in the brand colours." note="closure · proximity · similarity" dark={false} style={{ position: "absolute", left: 60, top: 56 }} />

      {/* parts, added up */}
      <div style={{ position: "absolute", left: 60, top: 420, display: "flex", alignItems: "center" }}>
        {KIT.map((c, i) => (
          <div key={c} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 112, textAlign: "center" }}>
              <svg width="92" height="92" viewBox="-18 -18 36 36" style={{ display: "block", margin: "0 auto", overflow: "visible" }}>
                <KitPiece i={i} fill={c} />
              </svg>
              <div className="mono" style={{ fontSize: 12, color: K.g600, marginTop: 8 }}>
                {KIT_NAMES[i][0].toLowerCase()}
              </div>
            </div>
            <span style={{ fontSize: 24, color: K.g400, width: 26, textAlign: "center", marginBottom: 20 }}>{i < KIT.length - 1 ? "+" : "="}</span>
          </div>
        ))}
        <div style={{ marginLeft: 22, marginBottom: 20 }}>
          <Mark draw={kit} size={190} />
        </div>
      </div>

      {/* the hidden row */}
      <div style={{ position: "absolute", left: 60, bottom: 70, display: "flex", alignItems: "center", gap: 12 }}>
        {[0, 1, 2].map((i) => (
          <svg key={i} width="30" height="30" viewBox="-16 -16 32 32">
            <KitPiece i={i} fill={K.ink} />
          </svg>
        ))}
        <span className="mono" style={{ fontSize: 12, color: K.g600, marginLeft: 6 }}>
          top row: record, stop, play
        </span>
      </div>

      {/* same five, rearranged */}
      <div style={{ position: "absolute", right: 60, top: 56, width: 280, height: 280, background: K.deep, color: K.cream, padding: 16 }}>
        <div className="label" style={{ color: K.g500 }}>
          Same five, rearranged
        </div>
        <svg width="190" height="190" viewBox="-6 -6 112 112" style={{ display: "block", margin: "16px auto 0", overflow: "visible" }}>
          {pose.map(([x, y, r], i) => (
            <g key={i} style={{ transform: `translate(${x}px, ${y}px) rotate(${r}deg)`, transition: "transform 0.9s cubic-bezier(.7,0,.3,1)" }}>
              <KitPiece i={i} fill={KIT[i]} />
            </g>
          ))}
        </svg>
      </div>

      <IconRow
        id="kit"
        draw={kit}
        fg={K.ink}
        style={{ position: "absolute", right: 60, bottom: 60 }}
        lockup={
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <Mark draw={kit} size={44} />
            <Wordmark h={40} fg={K.ink} />
          </div>
        }
      />
    </div>
  );
}
