import { Canvas, Storyboard } from "tempo-sdk/canvas";
import Storyboard2 from "./Storyboard2";
import Storyboard3 from "./Storyboard3";
import Storyboard4 from "./Storyboard4";
import Storyboard5 from "./Storyboard5";
import Storyboard6 from "./Storyboard6";
import Storyboard7 from "./Storyboard7";

export default function TempoLogoShortlistCanvas() {
  return (
    <Canvas name="TEMPO Logo Shortlist" backgroundColor="#232323">
      <Storyboard id="Echo" name="1 · Prompt" component={Storyboard2} layout={{ x: 0, y: 0 }} />
      <Storyboard id="Horizon" name="2 · Horizon" component={Storyboard3} layout={{ x: 1500, y: 0 }} />
      <Storyboard id="Kit" name="3 · The Kit" component={Storyboard4} layout={{ x: 3000, y: 0 }} />
      <Storyboard id="Curve" name="4 · Allegro" component={Storyboard5} layout={{ x: 4500, y: 0 }} />
      <Storyboard id="Bird" name="5 · The team · pick one" component={Storyboard7} layout={{ x: 6000, y: 0 }} />
      <Storyboard id="Dock" name="In the dock · all five" component={Storyboard6} layout={{ x: 0, y: 1000 }} />
    </Canvas>
  );
}
