// ALLEGRO — a split page: the mark on a field of brand lavender, the words on black.
import { Head, IconRow } from "./Text";
import { allegro, AllegroArt, K } from "./shared";

export default function Storyboard5() {
  return (
    <div className="ts" style={{ width: 1400, height: 860, background: K.deep, color: K.cream }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 860, background: K.lav }}>
        <svg width="620" height="620" viewBox="0 0 100 100" style={{ position: "absolute", left: 40, top: 120 }}>
          <AllegroArt a="#F4F1EA" b="#321D43" beat />
        </svg>
      </div>

      <Head n={4} name="Allegro" line="A frame, moving fast." why="it is the simplest of the five, and it says speed at any size." note="2 shapes · 2 colours · common fate · golden rectangle" style={{ position: "absolute", left: 780, top: 110 }} />
      <div style={{ position: "absolute", left: 780, top: 450, display: "flex", alignItems: "baseline", gap: 14 }}>
        <span className="serif" style={{ fontSize: 40, fontStyle: "italic", color: K.lavSoft }}>
          allegro
        </span>
        <span className="mono" style={{ fontSize: 12, color: K.g500 }}>
          the tempo marking for fast and lively
        </span>
      </div>
      <IconRow id="curve" draw={allegro} fg={K.cream} style={{ position: "absolute", left: 780, bottom: 110 }} />
    </div>
  );
}
