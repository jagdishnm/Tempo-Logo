// PROMPT — the mark, large, with its two parts named and the prompt it reads as.
import { Head, IconRow } from "./Text";
import { echo, K, PromptArt } from "./shared";

export default function Storyboard2() {
  return (
    <div className="ts" style={{ width: 1400, height: 860, background: K.deep, color: K.cream }}>
      <Head n={1} name="Prompt" line="A cursor, and the caret that follows it." why="it puts design and code side by side as the two things you hold: the pointer and the caret." note="2 shapes · 2 colours · proximity · 1.618 : 1" style={{ position: "absolute", left: 60, top: 56 }} />
      <IconRow id="echo" draw={echo} fg={K.cream} style={{ position: "absolute", right: 60, top: 70 }} />

      <svg width="440" height="440" viewBox="4 2 92 92" style={{ position: "absolute", left: 480, top: 366 }}>
        <defs>
          <linearGradient id="promptA" gradientUnits="userSpaceOnUse" x1="12" y1="12" x2="50" y2="66">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#E6CEFC" />
          </linearGradient>
        </defs>
        <PromptArt a="url(#promptA)" b="#B46CF8" beat />
      </svg>
      <div className="mono" style={{ position: "absolute", right: 940, top: 500, fontSize: 12, color: K.g500, textAlign: "right" }}>
        the cursor · design
      </div>
      <div className="mono" style={{ position: "absolute", left: 930, top: 736, fontSize: 12, color: K.g500 }}>
        the caret · code
      </div>
      <div style={{ position: "absolute", left: 60, bottom: 70, display: "flex", alignItems: "baseline", gap: 14 }}>
        <span className="mono" style={{ fontSize: 34, color: K.lavSoft }}>
          &gt;_
        </span>
        <span className="mono" style={{ fontSize: 12, color: K.g500 }}>
          together they read as a prompt
        </span>
      </div>
    </div>
  );
}
