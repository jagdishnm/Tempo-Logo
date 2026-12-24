import type { ReactNode } from "react";
import { Board, C } from "./ui";
import { Wordmark } from "./brand";
import {
  CursorBreak,
  CursorHandles,
  FlowCommitT,
  FlowT,
  LayersOverlap,
  M,
  PlayheadBeats,
  PlayheadT,
  Sketch,
  WordCursor,
  WordSelected,
  WordTimeline,
  WordWithSymbol,
} from "./marks2";

function WM({ cap, children, dark = false }: { cap: string; children: ReactNode; dark?: boolean }) {
  return (
    <div style={{ marginBottom: 26 }}>
      <div style={{ fontSize: 13, color: "#009A53", marginBottom: 10 }}>{cap}</div>
      <div style={{ background: dark ? C.night : "transparent", padding: dark ? "18px 20px" : 0, display: "inline-block", ["--sk-bg" as string]: dark ? C.night : C.paper }}>
        {children}
      </div>
    </div>
  );
}

function Lockup({ children, fg = C.ink }: { children: ReactNode; fg?: string }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <M size={46}>{children}</M>
      <Wordmark h={40} fg={fg} />
    </div>
  );
}

export default function Storyboard4() {
  return (
    <Board no="04" kicker="Wordmark integrations · combinations · review" title="Concept:" accent="infinite possibilities.">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: 56 }}>
        <div>
          <div className="tb-label" style={{ marginBottom: 20 }}>
            Wordmark — the existing “Tempo”, with one idea built in
          </div>
          <WM cap="Crossbar becomes the timeline every letter sits on">
            <WordTimeline h={64} />
          </WM>
          <WM cap="The “o” is selected — the brand's handles live inside the name">
            <WordSelected h={64} accent={C.accent} />
          </WM>
          <WM cap="A live text cursor — Tempo is typed, not drawn" dark>
            <WordCursor h={56} fg={C.paper} />
          </WM>
          <WM cap="Symbol replaces the T (Pe°ple‑style) · Cursor">
            <WordWithSymbol h={64} Symbol={CursorBreak} />
          </WM>
          <WM cap="Symbol replaces the T · Merge">
            <WordWithSymbol h={64} Symbol={FlowT} />
          </WM>
          <WM cap="Symbol replaces the T · Playhead">
            <WordWithSymbol h={64} Symbol={PlayheadBeats} />
          </WM>

          <div className="tb-label" style={{ marginTop: 32, marginBottom: 16 }}>
            Symbol + wordmark lockups
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
            <Lockup><CursorBreak /></Lockup>
            <Lockup><FlowCommitT /></Lockup>
            <Lockup><PlayheadBeats /></Lockup>
            <Lockup><LayersOverlap /></Lockup>
          </div>
        </div>

        <div>
          <div className="tb-label" style={{ marginBottom: 6 }}>
            Combination of concepts
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <Sketch w={330} caption="B × A · cursor + handles" verdict="no" notes={[
              { t: "Pointer (design)", x: 106, y: 70, to: [58, 68] },
              { t: "Handles (canvas)", x: 106, y: 8, to: [96, 6] },
              { t: "Too many ideas at once", x: -6, y: 110, to: [10, 96] },
            ]}><CursorHandles /></Sketch>
            <Sketch w={330} caption="B refined · pointer breaks out" verdict="star" notes={[
              { t: "Pointer exits the stem", x: 106, y: 94, to: [62, 90] },
              { t: "Reads at 16px", x: 106, y: 60, to: [68, 66] },
              { t: "Letter T (code)", x: -6, y: 22, to: [7, 22] },
            ]}><CursorBreak /></Sketch>
            <Sketch w={330} caption="D × A · merge + commit dot" verdict="star" notes={[
              { t: "Designer's branch", x: -6, y: 8, to: [8, 15] },
              { t: "Engineer's commit", x: 106, y: 8, to: [90, 14] },
              { t: "Shipped as one", x: 106, y: 82, to: [60, 82] },
            ]}><FlowCommitT /></Sketch>
            <Sketch w={330} caption="E × tempo · beats in the crossbar" verdict="star" notes={[
              { t: "One bar of 4/4", x: -6, y: 70, to: [8, 56] },
              { t: "Playhead = now", x: 106, y: 4, to: [69, 10] },
              { t: "Stem = the moment", x: 106, y: 76, to: [58, 76] },
            ]}><PlayheadBeats /></Sketch>
            <Sketch w={330} caption="E raw · playhead with keyframes" verdict="yes" notes={[
              { t: "Keyframe detail fills in small", x: -6, y: 60, to: [18, 28] },
            ]}><PlayheadT /></Sketch>
            <Sketch w={330} caption="G · overlap is the product" verdict="yes" notes={[
              { t: "Strong idea, busy at 16px", x: -6, y: 104, to: [24, 88] },
            ]}><LayersOverlap /></Sketch>
          </div>

          <div style={{ marginTop: 24, background: C.white, border: `1px solid ${C.line}`, padding: 22 }}>
            <div className="tb-label" style={{ marginBottom: 12 }}>
              Review notes
            </div>
            {[
              ["★", "Cursor, Merge and Playhead each carry 3 meanings in one silhouette — shortlist."],
              ["✓", "Pinwheel, Layers overlap, Handles closure — keep as secondary graphics / motion."],
              ["✕", "Combining two ideas in one mark (cursor + handles) dilutes both — kill."],
              ["→", "Can iterate on form: stem width, pointer scale, branch curvature."],
              ["→", "Try integrating the chosen symbol into the wordmark's T."],
            ].map(([i, t]) => (
              <div key={t} style={{ display: "grid", gridTemplateColumns: "28px 1fr", padding: "6px 0", fontSize: 14 }}>
                <span style={{ color: i === "★" ? C.accent : i === "✕" ? "#CC5659" : i === "✓" ? "#009A53" : C.muted, fontWeight: 600 }}>{i}</span>
                <span className="tb-serif" style={{ fontSize: 16 }}>
                  {t}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Board>
  );
}
