import { Canvas, Storyboard } from "tempo-sdk/canvas";
import Storyboard0 from "./Storyboard0";
import Storyboard1 from "./Storyboard1";
import Storyboard2 from "./Storyboard2";
import Storyboard3 from "./Storyboard3";
import Storyboard4 from "./Storyboard4";
import Storyboard5 from "./Storyboard5";
import Storyboard6 from "./Storyboard6";
import Storyboard7 from "./Storyboard7";

export default function TempoLogoIdentityCanvas() {
  return (
    <Canvas name="TEMPO Logo Identity" backgroundColor="#232323">
      <Storyboard id="Audit" name="00 · Current Mark Audit" component={Storyboard0} layout={{ x: -1700, y: 0 }} />
      <Storyboard id="Strategy" name="01 · Brief & Strategy" component={Storyboard1} layout={{ x: 0, y: 0 }} />
      <Storyboard id="Exploration" name="02 · Exploration Sheet" component={Storyboard2} layout={{ x: 1700, y: 0 }} />
      <Storyboard id="Concepts" name="03 · Concept Deep-dives" component={Storyboard3} layout={{ x: 3400, y: 0 }} />
      <Storyboard id="Evaluation" name="04 · Evaluation" component={Storyboard4} layout={{ x: 5100, y: 0 }} />
      <Storyboard id="Refinement" name="05 · Refinement" component={Storyboard5} layout={{ x: 6800, y: 0 }} />
      <Storyboard id="FinalSystem" name="06 · Final Identity System" component={Storyboard6} layout={{ x: 8500, y: 0 }} />
      <Storyboard id="Applications" name="07 · Applications" component={Storyboard7} layout={{ x: 10200, y: 0 }} />
    </Canvas>
  );
}
