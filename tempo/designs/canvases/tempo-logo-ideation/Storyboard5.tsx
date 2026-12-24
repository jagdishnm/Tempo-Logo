import type { ComponentType } from "react";
import { Board, C } from "./ui";
import { Row } from "./Row";
import { BeatT, CursorBreak, CursorT, FlowCommitT, FlowT, GitGraph, M, PlayheadBeats, PlayheadT, Sketch, TuningFork } from "./marks2";

const W = 240;

function SmallTest({ Mark }: { Mark: ComponentType<{ fg?: string }> }) {
  return (
    <div style={{ alignSelf: "center", marginLeft: 12 }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 12 }}>
        {[48, 32, 24, 16].map((s) => (
          <div key={s} style={{ width: s, height: s, background: C.night, borderRadius: s * 0.22, display: "grid", placeItems: "center" }}>
            <M size={s * 0.72}>
              <Mark fg={C.paper} />
            </M>
          </div>
        ))}
      </div>
      <div className="tb-mono" style={{ fontSize: 10, color: C.muted, marginTop: 8 }}>
        48 · 32 · 24 · 16 px
      </div>
    </div>
  );
}

const CursorScaled = ({ fg }: { fg?: string }) => <CursorT fg={fg} px={37} py={44} s={2.2} stem={[34, 32]} />;
const CursorSoft = ({ fg }: { fg?: string }) => <CursorT fg={fg} px={37} py={45} s={2.5} stem={[34, 32]} r={5} />;

export default function Storyboard5() {
  return (
    <Board no="05" kicker="Shortlist · iterate on form" title="Three ideas," accent="pushed further.">
      <Row n="★1" k="Designer × Engineer" title="The Cursor" note="The designer's pointer, cut out of the engineer's letter.">
        <Sketch w={W} caption="raw · pointer inside" notes={[{ t: "Lost below 32px", x: 106, y: 70, to: [62, 66] }]}><CursorT /></Sketch>
        <Sketch w={W} caption="scaled pointer" notes={[{ t: "Stem 30 → 32u", x: 106, y: 40, to: [66, 40] }]}><CursorScaled /></Sketch>
        <Sketch w={W} caption="breaks out of the stem ★" verdict="star" notes={[{ t: "Tail exits the base", x: 106, y: 96, to: [62, 90] }]}><CursorBreak /></Sketch>
        <Sketch w={W} caption="softened corners" verdict="no" notes={[{ t: "Too friendly, loses precision", x: 106, y: 20, to: [92, 14] }]}><CursorSoft /></Sketch>
        <SmallTest Mark={CursorBreak} />
      </Row>
      <Row n="★2" k="Ship · Together" title="The Merge" note="Designer and engineer branches flow into one production stem.">
        <Sketch w={W} caption="git graph" notes={[{ t: "Too literal", x: 106, y: 40, to: [56, 40] }]}><GitGraph /></Sketch>
        <Sketch w={W} caption="tuning fork" notes={[{ t: "Reads Y / U", x: 106, y: 30, to: [82, 30] }]}><TuningFork /></Sketch>
        <Sketch w={W} caption="flowing T" verdict="yes" notes={[{ t: "Symmetric = static", x: 106, y: 70, to: [60, 70] }]}><FlowT /></Sketch>
        <Sketch w={W} caption="+ engineer's commit ★" verdict="star" notes={[{ t: "Asymmetry = motion", x: 106, y: 70, to: [60, 70] }, { t: "Commit / human dot", x: 106, y: 4, to: [90, 14] }]}><FlowCommitT /></Sketch>
        <SmallTest Mark={FlowCommitT} />
      </Row>
      <Row n="★3" k="Tempo" title="The Playhead" note="The T keeps time: one bar of four beats, and the moment that is now.">
        <Sketch w={W} caption="beats" notes={[{ t: "Static", x: 106, y: 60, to: [59, 60] }]}><BeatT /></Sketch>
        <Sketch w={W} caption="playhead + keyframes" verdict="yes" notes={[{ t: "Keyframes fill in small", x: -6, y: 52, to: [18, 28] }]}><PlayheadT /></Sketch>
        <Sketch w={W} caption="4 beats + playhead ★" verdict="star" notes={[{ t: "Gaps = rhythm", x: -6, y: 70, to: [20, 56] }, { t: "Now", x: 106, y: 6, to: [69, 12] }]}><PlayheadBeats /></Sketch>
        <SmallTest Mark={PlayheadBeats} />
      </Row>
    </Board>
  );
}
