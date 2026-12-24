import { Board } from "./ui";
import { Row } from "./Row";
import {
  ArrowT,
  CommitT,
  CursorT,
  FlagT,
  FlowT,
  GitGraph,
  HandlesBox,
  HandlesClosure,
  HandlesDrag,
  HandlesTerminals,
  IBeam,
  IBeamT,
  PlayInT,
  PlayTri,
  Sketch,
  TuningFork,
  TwoCursors,
} from "./marks2";

const W = 290;

export default function Storyboard2() {
  return (
    <Board no="02" kicker="Logo ideation 1.0 · annotated sketches" title="Letter T," accent="many meanings.">
      <Row n="A" k="Canvas" title="T + selection handles" note="Tempo's own motif — the design object, selected.">
        <Sketch w={W} caption="raw shape" notes={[
          { t: "Letter T", x: -6, y: 40, to: [30, 32] },
          { t: "Selection handle", x: 106, y: 4, to: [93, 11] },
          { t: "Canvas = bounding box", x: 106, y: 104, to: [92, 93] },
        ]}><HandlesBox /></Sketch>
        <Sketch w={W} caption="handles as terminals" notes={[
          { t: "Handle", x: -6, y: 20, to: [7, 26] },
          { t: "Node / component", x: 106, y: 96, to: [59, 84] },
        ]}><HandlesTerminals /></Sketch>
        <Sketch w={W} caption="closure — box is implied" verdict="yes" notes={[
          { t: "Box exists only in the mind", x: 106, y: 110, to: [91, 94] },
          { t: "Letter T", x: -6, y: 54, to: [40, 54] },
        ]}><HandlesClosure /></Sketch>
        <Sketch w={W} caption="drag = every pixel by hand" notes={[
          { t: "Resize handle", x: 106, y: 12, to: [95, 22] },
          { t: "Forward", x: 106, y: 56, to: [86, 47] },
        ]}><HandlesDrag /></Sketch>
      </Row>

      <Row n="B" k="Designer × Engineer" title="Pointer + I‑beam" note="The two cursors of the two disciplines.">
        <Sketch w={W} caption="text cursor" notes={[{ t: "I‑beam = code", x: 106, y: 50, to: [58, 50] }]}><IBeam /></Sketch>
        <Sketch w={W} caption="remove the foot" notes={[
          { t: "Letter T emerges", x: 106, y: 16, to: [83, 18] },
          { t: "foot removed", x: 106, y: 96, to: [77, 86] },
        ]}><IBeamT /></Sketch>
        <Sketch w={W} caption="pointer inside the stem" verdict="star" notes={[
          { t: "Letter T (code)", x: -6, y: 20, to: [7, 22] },
          { t: "Pointer (design)", x: 106, y: 72, to: [58, 68] },
          { t: "Figure–ground", x: -6, y: 82, to: [38, 72] },
        ]}><CursorT /></Sketch>
        <Sketch w={W} caption="two cursors, one canvas" notes={[
          { t: "Designer", x: -6, y: 30, to: [13, 30] },
          { t: "Engineer", x: 106, y: 52, to: [82, 52] },
        ]}><TwoCursors /></Sketch>
      </Row>

      <Row n="C" k="Ship" title="Run · play · forward" note="The Run button lives in the product — and could live in the T.">
        <Sketch w={W} caption="the Run button" notes={[{ t: "Run = ship", x: 106, y: 50, to: [82, 50] }]}><PlayTri /></Sketch>
        <Sketch w={W} caption="T + pennant" notes={[
          { t: "Letter T", x: -6, y: 18, to: [7, 18] },
          { t: "Play / forward", x: 106, y: 18, to: [80, 24] },
          { t: "Milestone flag", x: 106, y: 76, to: [41, 72] },
        ]}><FlagT /></Sketch>
        <Sketch w={W} caption="play hidden in the stem" notes={[{ t: "Run, in negative space", x: 106, y: 66, to: [64, 64] }]}><PlayInT /></Sketch>
        <Sketch w={W} caption="crossbar points forward" notes={[
          { t: "Momentum", x: 106, y: 28, to: [93, 28] },
          { t: "Letter T", x: -6, y: 64, to: [29, 64] },
        ]}><ArrowT /></Sketch>
      </Row>

      <Row n="D" k="Ship · Together" title="Two branches, one T" note="Design and code merge into one source of truth.">
        <Sketch w={W} caption="git graph" notes={[
          { t: "Design branch", x: -6, y: 22, to: [12, 22] },
          { t: "main", x: 106, y: 86, to: [60, 86] },
        ]}><GitGraph /></Sketch>
        <Sketch w={W} caption="tuning fork" notes={[
          { t: "Sets the pitch for everyone", x: 106, y: 18, to: [83, 20] },
          { t: "Two prongs → one stem", x: 106, y: 82, to: [59, 80] },
        ]}><TuningFork /></Sketch>
        <Sketch w={W} caption="commits at both ends" notes={[
          { t: "Design commit", x: -6, y: 6, to: [10, 13] },
          { t: "Code commit", x: 106, y: 6, to: [90, 13] },
          { t: "Merged", x: 106, y: 70, to: [58, 70] },
        ]}><CommitT /></Sketch>
        <Sketch w={W} caption="branches flow into one stem" verdict="star" notes={[
          { t: "Designer", x: -6, y: 8, to: [8, 14] },
          { t: "Engineer", x: 106, y: 8, to: [92, 14] },
          { t: "One source of truth", x: 106, y: 82, to: [60, 82] },
        ]}><FlowT /></Sketch>
      </Row>
    </Board>
  );
}
