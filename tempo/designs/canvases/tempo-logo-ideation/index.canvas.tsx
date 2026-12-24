import { Canvas, Storyboard } from "tempo-sdk/canvas";
import Storyboard1 from "./Storyboard1";
import Storyboard2 from "./Storyboard2";
import Storyboard3 from "./Storyboard3";
import Storyboard4 from "./Storyboard4";
import Storyboard5 from "./Storyboard5";
import Storyboard6 from "./Storyboard6";
import Storyboard7 from "./Storyboard7";
import Storyboard8 from "./Storyboard8";

export default function TempoLogoIdeationCanvas() {
  return (
    <Canvas name="TEMPO Logo Ideation" backgroundColor="#232323">
      <Storyboard id="Attributes" name="01 · Logo Attributes" component={Storyboard1} layout={{ x: 0, y: 0 }} />
      <Storyboard id="Ideation1" name="02 · Ideation 1.0" component={Storyboard2} layout={{ x: 1700, y: 0 }} />
      <Storyboard id="Ideation2" name="03 · Ideation 2.0" component={Storyboard3} layout={{ x: 3400, y: 0 }} />
      <Storyboard id="Wordmarks" name="04 · Wordmarks & Combinations" component={Storyboard4} layout={{ x: 5100, y: 0 }} />
      <Storyboard id="Shortlist" name="05 · Shortlist Iterations" component={Storyboard5} layout={{ x: 6800, y: 0 }} />
      <Storyboard id="Finalists" name="06 · Finalists on Brand" component={Storyboard6} layout={{ x: 8500, y: 0 }} />
      <Storyboard id="Competitors" name="07 · Competitor Landscape" component={Storyboard7} layout={{ x: 10200, y: 0 }} />
      <Storyboard id="Round3" name="08 · Round 3 Directions" component={Storyboard8} layout={{ x: 11900, y: 0 }} />
    </Canvas>
  );
}
