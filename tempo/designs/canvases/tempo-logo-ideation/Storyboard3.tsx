import { Board } from "./ui";
import { Row } from "./Row";
import {
  BeatT,
  LayersOutline,
  LayersOverlap,
  LayersSolid,
  PersonT,
  Pinwheel,
  PlayheadT,
  RadialFrame,
  Sketch,
  SplitT,
  Tracks,
  Triad,
  TwoPeople,
} from "./marks2";

const W = 290;

export default function Storyboard3() {
  return (
    <Board no="03" kicker="Logo ideation 2.0 · annotated sketches" title="Time, layers," accent="people.">
      <Row n="E" k="Tempo" title="Timeline · beats · playhead" note="A visual depiction of time — the literal meaning of the name.">
        <Sketch w={W} caption="timeline tracks" notes={[
          { t: "Each row = a track", x: 106, y: 20, to: [67, 18] },
          { t: "Rhythm of work", x: -6, y: 52, to: [9, 50] },
        ]}><Tracks /></Sketch>
        <Sketch w={W} caption="T emerges from beats" notes={[
          { t: "Bar", x: -6, y: 18, to: [9, 18] },
          { t: "4 beats = stem", x: 106, y: 60, to: [59, 60] },
          { t: "Emergence", x: 106, y: 96, to: [59, 86] },
        ]}><BeatT /></Sketch>
        <Sketch w={W} caption="T = playhead on a timeline" verdict="star" notes={[
          { t: "Playhead = “now”", x: 106, y: 2, to: [68, 10] },
          { t: "Timeline", x: -6, y: 26, to: [5, 26] },
          { t: "Keyframes", x: -6, y: 50, to: [18, 28] },
          { t: "Letter T", x: 106, y: 76, to: [57, 76] },
        ]}><PlayheadT /></Sketch>
        <Sketch w={W} caption="“the T keeps time”" notes={[
          { t: "Scrubbing", x: 106, y: 30, to: [80, 30] },
        ]}>
          <g transform="translate(0 0)">
            <rect x="6" y="18" width="88" height="14" fill="#0E0E0E" opacity="0.18" />
            <rect x="6" y="18" width="48" height="14" fill="#0E0E0E" />
            <rect x="48" y="32" width="12" height="60" fill="#0E0E0E" />
            <polygon points="37,4 71,4 71,28 54,42 37,28" fill="#0E0E0E" style={{ stroke: "var(--sk-bg,#FFFFFF)" }} strokeWidth="4" paintOrder="stroke" />
          </g>
        </Sketch>
      </Row>

      <Row n="F" k="Together" title="Radial forms" note="Many hands, one tempo — the ensemble in sync.">
        <Sketch w={W} caption="three Ts · epicenter" notes={[
          { t: "Letter T × 3", x: 106, y: 10, to: [72, 12] },
          { t: "Epicenter", x: 106, y: 60, to: [52, 52] },
        ]}><Triad /></Sketch>
        <Sketch w={W} caption="four Ts · a frame" notes={[
          { t: "Canvas frame", x: 106, y: 8, to: [70, 10] },
          { t: "Focus", x: 106, y: 60, to: [54, 52] },
        ]}><RadialFrame /></Sketch>
        <Sketch w={W} caption="pinwheel · in motion" verdict="yes" notes={[
          { t: "Rotation = motion", x: 106, y: 8, to: [86, 12] },
          { t: "Connection", x: -6, y: 50, to: [20, 50] },
        ]}><Pinwheel /></Sketch>
      </Row>

      <Row n="G" k="Code · Production" title="Layers & components" note="Design layer over the code layer — and where they overlap is Tempo.">
        <Sketch w={W} caption="two layers" notes={[
          { t: "Design layer", x: -6, y: 8, to: [8, 10] },
          { t: "Code layer", x: 106, y: 100, to: [64, 98] },
        ]}><LayersOutline /></Sketch>
        <Sketch w={W} caption="the overlap is the product" verdict="yes" notes={[
          { t: "Overlap = Tempo", x: 106, y: 30, to: [70, 22] },
          { t: "Interconnectedness", x: -6, y: 70, to: [34, 60] },
        ]}><LayersOverlap /></Sketch>
        <Sketch w={W} caption="design on top of code" notes={[
          { t: "Selected layer", x: -6, y: 18, to: [8, 14] },
          { t: "Production underneath", x: 106, y: 96, to: [66, 94] },
        ]}><LayersSolid /></Sketch>
      </Row>

      <Row n="H" k="Human element" title="T as people" note="You don't have to choose between designer and engineer.">
        <Sketch w={W} caption="T + head = person" notes={[
          { t: "Human element", x: 106, y: 12, to: [61, 14] },
          { t: "Open arms", x: -6, y: 40, to: [12, 38] },
        ]}><PersonT /></Sketch>
        <Sketch w={W} caption="two people, one beam" notes={[
          { t: "Designer", x: -6, y: 10, to: [19, 12] },
          { t: "Engineer", x: 106, y: 10, to: [81, 12] },
          { t: "Shared crossbar", x: 106, y: 60, to: [86, 36] },
        ]}><TwoPeople /></Sketch>
        <Sketch w={W} caption="split T · two halves" notes={[
          { t: "Design (solid)", x: 20, y: 108, to: [30, 90], a: "middle" },
          { t: "Code (outline)", x: 106, y: 80, to: [67, 80] },
          { t: "Closure", x: 106, y: 6, to: [52, 12] },
        ]}><SplitT /></Sketch>
      </Row>
    </Board>
  );
}
