import { Canvas, Storyboard } from "tempo-sdk/canvas";
import Storyboard1 from "./Storyboard1";
import Storyboard2 from "./Storyboard2";
import Storyboard3 from "./Storyboard3";
import Storyboard4 from "./Storyboard4";
import Storyboard5 from "./Storyboard5";
import Storyboard6 from "./Storyboard6";
import Storyboard7 from "./Storyboard7";
import Storyboard8 from "./Storyboard8";
import Storyboard9 from "./Storyboard9";
import Storyboard10 from "./Storyboard10";
import Storyboard11 from "./Storyboard11";
import Storyboard12 from "./Storyboard12";
import Storyboard13 from "./Storyboard13";
import Storyboard14 from "./Storyboard14";
import Storyboard15 from "./Storyboard15";
import Storyboard16 from "./Storyboard16";
import Storyboard17 from "./Storyboard17";
import Storyboard18 from "./Storyboard18";
import Storyboard19 from "./Storyboard19";
import Storyboard20 from "./Storyboard20";
import Storyboard21 from "./Storyboard21";
import Storyboard22 from "./Storyboard22";

export default function TempoLogoProcessCanvas() {
  return (
    <Canvas name="TEMPO Logo Process" backgroundColor="#232323">
      <Storyboard id="Ethos" name="01 · Ethos" component={Storyboard1} layout={{ x: 0, y: 0 }} />
      <Storyboard id="Direction" name="02 · Creative Direction" component={Storyboard2} layout={{ x: 1700, y: 0 }} />
      <Storyboard id="Keywords" name="03 · Keywords" component={Storyboard13} layout={{ x: 3400, y: 0 }} />
      <Storyboard id="Ideation" name="04 · Ideation · real-world sources" component={Storyboard3} layout={{ x: 0, y: 2300 }} />
      <Storyboard id="Fusion" name="05 · Ideation · T + design + code" component={Storyboard9} layout={{ x: 1700, y: 2300 }} />
      <Storyboard id="Reduced" name="06 · Ideation · two shapes, one T" component={Storyboard11} layout={{ x: 3400, y: 2300 }} />
      <Storyboard id="Curve" name="07 · Ideation · the curve" component={Storyboard12} layout={{ x: 5100, y: 2300 }} />
      <Storyboard id="Human" name="08 · Ideation · T + people" component={Storyboard14} layout={{ x: 6800, y: 2300 }} />
      <Storyboard id="Drawn" name="08b · Ideation · drawn sketches" component={Storyboard20} layout={{ x: 8500, y: 2300 }} />
      <Storyboard id="ConceptFace" name="09 · Concept 1 · Two Ways of Seeing" component={Storyboard15} layout={{ x: 0, y: 4700 }} />
      <Storyboard id="ConceptMaker" name="10 · Concept 2 · The Maker" component={Storyboard16} layout={{ x: 1700, y: 4700 }} />
      <Storyboard id="ConceptKit" name="11 · Concept 3 · The Kit" component={Storyboard17} layout={{ x: 3400, y: 4700 }} />
      <Storyboard id="ConceptCurve" name="12 · Concept 4 · The Curve" component={Storyboard18} layout={{ x: 5100, y: 4700 }} />
      <Storyboard id="FinalFour" name="13 · Final Concepts" component={Storyboard19} layout={{ x: 6800, y: 4700 }} />
      <Storyboard id="KitExplored" name="K · The Kit, explored" component={Storyboard21} layout={{ x: 8500, y: 4700 }} />
      <Storyboard id="Premium" name="P · Premium round" component={Storyboard22} layout={{ x: 10200, y: 4700 }} />
      <Storyboard id="Concept1" name="A1 · Archive · The Downbeat" component={Storyboard4} layout={{ x: 0, y: 7800 }} />
      <Storyboard id="Concept2" name="A2 · Archive · Warp & Weft" component={Storyboard5} layout={{ x: 1700, y: 7800 }} />
      <Storyboard id="Concept3" name="A3 · Archive · In Stroke" component={Storyboard6} layout={{ x: 3400, y: 7800 }} />
      <Storyboard id="Concept4" name="A4 · Archive · Formation" component={Storyboard7} layout={{ x: 5100, y: 7800 }} />
      <Storyboard id="Final" name="A5 · Archive · earlier final" component={Storyboard8} layout={{ x: 6800, y: 7800 }} />
      <Storyboard id="Reading" name="A6 · Archive · reading sequence" component={Storyboard10} layout={{ x: 8500, y: 7800 }} />
    </Canvas>
  );
}
