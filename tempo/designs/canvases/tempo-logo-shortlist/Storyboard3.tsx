// HORIZON — the page is the view tempo.new opens on: a dark curve, and light running along its edge.
// The mark is that edge and nothing else.
import { Head, IconRow } from "./Text";
import { horizon, K } from "./shared";

export default function Storyboard3() {
  return (
    <div className="ts" style={{ width: 1400, height: 860, color: K.cream, background: "#0E0E0E" }}>
      {/* the icon's own drawing, at page scale: 1 unit = 14 px */}
      <svg width="1400" height="860" viewBox="0 0 1400 860" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="hzSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#191919" />
            <stop offset="1" stopColor="#0E0E0E" />
          </linearGradient>
          <radialGradient id="hzHalo" gradientUnits="userSpaceOnUse" cx="50" cy="50" r="50">
            <stop offset="0" stopColor="#FF898C" stopOpacity="0.55" />
            <stop offset="0.5" stopColor="#9B3BF6" stopOpacity="0.3" />
            <stop offset="1" stopColor="#9B3BF6" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hzStem" gradientUnits="userSpaceOnUse" x1="0" y1="57" x2="0" y2="82">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#CD9DFA" />
          </linearGradient>
          <linearGradient id="hzRim" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="0">
            <stop offset="0" stopColor="#B46CF8" />
            <stop offset="0.26" stopColor="#FF898C" />
            <stop offset="0.4" stopColor="#FFFFFF" />
            <stop offset="0.6" stopColor="#FFFFFF" />
            <stop offset="0.74" stopColor="#FF898C" />
            <stop offset="1" stopColor="#B46CF8" />
          </linearGradient>
        </defs>
        <rect width="1400" height="860" fill="url(#hzSky)" />
        <g transform="translate(0 -224) scale(14)">
          <rect y="10" width="100" height="70" fill="url(#hzHalo)" />
          <circle cx="50" cy="218" r="160" fill="#0A0A0A" />
          <path d="M44 52 H56 V98 A6 6 0 0 1 44 98 Z" fill="url(#hzStem)" />
          <path className="ts-beat" d="M-37.9 84.3 A120 120 0 0 1 137.9 84.3 A160 160 0 0 0 -37.9 84.3 Z" fill="url(#hzRim)" />
          <path d="M39.5 58.3 L44 58.1 L44 63 Q44 58.4 39.5 58.3 Z M60.5 58.3 L56 58.1 L56 63 Q56 58.4 60.5 58.3 Z" fill="url(#hzRim)" />
        </g>
      </svg>

      <Head n={2} name="Horizon" line="The edge of light, and its reflection." why="it comes straight from tempo.new, so it is already the brand." note="continuity · the light sits on the golden section" align="center" style={{ position: "absolute", left: 0, right: 0, top: 56 }} />
      <IconRow id="horizon" draw={horizon} fg={K.cream} style={{ position: "absolute", left: 60, bottom: 56 }} />
      <div className="mono" style={{ position: "absolute", right: 60, bottom: 64, fontSize: 12, color: K.g500, textAlign: "right" }}>
        taken from tempo.new
      </div>
    </div>
  );
}
