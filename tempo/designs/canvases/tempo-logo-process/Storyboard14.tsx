import type { ReactNode } from "react";
import { Board, C } from "./ui";
import { Wordmark } from "./brand";
import { M, Sketch } from "./marks2";
import { Downbeat } from "./marks4";
import {
  Clap,
  Conductor,
  FaceCursors,
  FaceInward,
  FaceMixed,
  FaceT,
  FaceWink,
  OpenArms,
  Pair,
  PersonUnder,
  TwoHands,
  Viewfinder,
  ViewfinderT,
  WordFace,
  WordO,
  WordPeople,
} from "./marks6";

const W = 232;

const Group = ({ title, children }: { title: string; children: ReactNode }) => (
  <div style={{ marginBottom: 14 }}>
    <div style={{ fontSize: 15, marginBottom: 2 }}>{title}</div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 2 }}>{children}</div>
  </div>
);

const WM = ({ cap, children }: { cap: string; children: ReactNode }) => (
  <div style={{ marginBottom: 30 }}>
    <div style={{ fontSize: 13, color: "#009A53", marginBottom: 10 }}>{cap}</div>
    {children}
  </div>
);

const Lock = ({ children }: { children: ReactNode }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginRight: 28, marginBottom: 18 }}>
    <M size={50}>{children}</M>
    <Wordmark h={42} />
  </div>
);

export default function Storyboard14() {
  return (
    <Board no="08" kicker="Logo ideation 3.0 · letter T + the human element" title="A T with" accent="people in it.">
      <div style={{ background: C.white, border: `1px solid ${C.line}`, padding: "28px 28px 18px", display: "grid", gridTemplateColumns: "1fr 400px", gap: 28, ["--sk-bg" as string]: C.white }}>
        <div>
          <Group title="Letter T + two people → a face  ·  top view: two people at one table">
            <Sketch w={W} caption="raw shape" verdict="star" notes={[
              { t: "Letter T", x: -6, y: 4, to: [7, 16] },
              { t: "Designer", x: -6, y: 66, to: [18, 54] },
              { t: "Engineer", x: 106, y: 66, to: [82, 54] },
              { t: "Brow + nose", x: 106, y: 90, to: [60, 80] },
            ]}><FaceT /></Sketch>
            <Sketch w={W} caption="facing each other" notes={[{ t: "Collaboration", x: 106, y: 66, to: [76, 50] }]}><FaceInward /></Sketch>
            <Sketch w={W} caption="wink = blink = beat" verdict="yes" notes={[{ t: "Caret, closed eye", x: 75, y: 76, to: [75, 53], a: "middle" }]}><FaceWink /></Sketch>
            <Sketch w={W} caption="two ways of seeing" verdict="star" notes={[
              { t: "Shape (design)", x: 25, y: 76, to: [25, 59], a: "middle" },
              { t: "Pixel (code)", x: 106, y: 70, to: [82, 56] },
            ]}><FaceMixed /></Sketch>
            <Sketch w={W} caption="cursor eyes" notes={[
              { t: "Pointer", x: -6, y: 70, to: [20, 56] },
              { t: "I‑beam", x: 106, y: 70, to: [80, 58] },
            ]}><FaceCursors /></Sketch>
          </Group>

          <Group title="Letter T + one person">
            <Sketch w={W} caption="person under the bar" verdict="star" notes={[
              { t: "Canvas, carried", x: 106, y: 6, to: [90, 16] },
              { t: "Human element", x: 106, y: 44, to: [61, 42] },
              { t: "Caret / body", x: 106, y: 86, to: [59, 78] },
            ]}><PersonUnder /></Sketch>
            <Sketch w={W} caption="the conductor" verdict="yes" notes={[
              { t: "Baton sets the tempo", x: 106, y: 30, to: [98, 12] },
              { t: "Open arms", x: -6, y: 52, to: [14, 40] },
            ]}><Conductor /></Sketch>
            <Sketch w={W} caption="open arms" notes={[{ t: "Human element", x: 106, y: 12, to: [61, 14] }]}><OpenArms /></Sketch>
            <Sketch w={W} caption="two people, one beam" notes={[
              { t: "Designer", x: -6, y: 6, to: [18, 12] },
              { t: "Engineer", x: 106, y: 6, to: [82, 12] },
            ]}><Pair /></Sketch>
          </Group>

          <Group title="Framing fingers = frame corners = brackets">
            <Sketch w={W} caption="finger frame" verdict="yes" notes={[
              { t: "Hand", x: -6, y: 6, to: [10, 14] },
              { t: "[ ] bracket", x: 106, y: 96, to: [92, 86] },
              { t: "Frame, by closure", x: 106, y: 40, to: [60, 50] },
            ]}><Viewfinder /></Sketch>
            <Sketch w={W} caption="T in the viewfinder" notes={[{ t: "Letter T", x: 106, y: 40, to: [73, 36] }]}><ViewfinderT /></Sketch>
            <Sketch w={W} caption="two hands make the T" verdict="yes" notes={[
              { t: "Designer's hand", x: -6, y: 8, to: [10, 18] },
              { t: "Engineer's hand", x: 106, y: 8, to: [90, 18] },
            ]}><TwoHands /></Sketch>
          </Group>

          <Group title="The beat, made by people">
            <Sketch w={W} caption="clap on the beat · high‑five" notes={[
              { t: "Two hands", x: -6, y: 70, to: [22, 78] },
              { t: "The beat", x: 106, y: 10, to: [70, 14] },
            ]}><Clap /></Sketch>
            <Sketch w={W} caption="four people, four beats (top view)" notes={[{ t: "Downbeat", x: 106, y: 90, to: [67, 80] }]}><Downbeat /></Sketch>
          </Group>
        </div>

        <div style={{ borderLeft: `1px solid ${C.line}`, paddingLeft: 28 }}>
          <div className="tb-label" style={{ marginBottom: 18 }}>
            Wordmark · the idea inside the name
          </div>
          <WM cap="Two heads on the shoulders of the “m”: two people, side by side">
            <WordPeople h={64} />
          </WM>
          <WM cap="The T gets its two eyes">
            <WordFace h={64} />
          </WM>
          <WM cap="The “o” looks back">
            <WordO h={64} />
          </WM>
          <div className="tb-label" style={{ margin: "34px 0 16px" }}>
            Symbol + wordmark
          </div>
          <Lock><FaceT /></Lock>
          <Lock><FaceMixed /></Lock>
          <Lock><PersonUnder /></Lock>
          <Lock><Viewfinder /></Lock>
          <div className="tb-label" style={{ margin: "20px 0 12px" }}>
            In brand colour
          </div>
          <div style={{ background: C.night, padding: 20, display: "flex", gap: 22, alignItems: "center" }}>
            <M size={64}><FaceT fg={C.paper} a={C.signal} /></M>
            <M size={64}><FaceMixed fg={C.paper} a={C.signal} /></M>
            <M size={64}><PersonUnder fg={C.paper} a={C.signal} /></M>
            <M size={64}><Viewfinder fg={C.paper} a={C.signal} /></M>
          </div>
        </div>
      </div>
    </Board>
  );
}
