import { Canvas, Storyboard } from "tempo-sdk/canvas";
import Storyboard2 from "./Storyboard2";
import Storyboard3 from "./Storyboard3";
import Storyboard13 from "./Storyboard13";
import Storyboard14 from "./Storyboard14";
import Storyboard15 from "./Storyboard15";
import Storyboard4 from "./Storyboard4";
import Storyboard5 from "./Storyboard5";
import Storyboard7 from "./Storyboard7";
import Storyboard10 from "./Storyboard10";
import Storyboard12 from "./Storyboard12";
import Storyboard16 from "./Storyboard16";
import Storyboard17 from "./Storyboard17";
import Storyboard18 from "./Storyboard18";
import Storyboard19 from "./Storyboard19";
import Storyboard20 from "./Storyboard20";
import Storyboard21 from "./Storyboard21";
import Storyboard22 from "./Storyboard22";
import Storyboard23 from "./Storyboard23";
import Storyboard24 from "./Storyboard24";
import LabelEcho from "./LabelEcho";
import LabelKit from "./LabelKit";
import LabelArch from "./LabelArch";
import LabelWorkspace from "./LabelWorkspace";

export default function TempoLogoShortlistCanvas() {
  return (
    <Canvas name="TEMPO Logo Shortlist" backgroundColor="#232323">
      {/* professional */}
      <Storyboard id="Echo" name="01 · Prompt · professional" component={Storyboard2} layout={{ x: 0, y: 0 }} />
      <Storyboard id="Horizon" name="02 · Horizon · professional" component={Storyboard3} layout={{ x: 1500, y: 0 }} />
      <Storyboard id="Fuse" name="03 · Fuse · professional" component={Storyboard13} layout={{ x: 3000, y: 0 }} />
      <Storyboard id="Pulse" name="04 · Pulse · professional" component={Storyboard14} layout={{ x: 4500, y: 0 }} />
      <Storyboard id="TheCurve" name="05 · The Curve · professional" component={Storyboard15} layout={{ x: 6000, y: 0 }} />
      {/* playful */}
      <Storyboard id="Kit" name="06 · The Kit · playful" component={Storyboard4} layout={{ x: 0, y: 1300 }} />
      <Storyboard id="Curve" name="07 · Allegro · playful" component={Storyboard5} layout={{ x: 1500, y: 1300 }} />
      <Storyboard id="Bird" name="08 · Beats · playful" component={Storyboard7} layout={{ x: 3000, y: 1300 }} />
      <Storyboard id="Wink" name="09 · Wink · playful" component={Storyboard10} layout={{ x: 4500, y: 1300 }} />
      <Storyboard id="Buddy" name="10 · Buddy · playful" component={Storyboard12} layout={{ x: 6000, y: 1300 }} />
      {/* modern */}
      <Storyboard id="Arch" name="11 · Select · modern" component={Storyboard16} layout={{ x: 0, y: 2600 }} />
      <Storyboard id="Flow" name="12 · Flow · modern" component={Storyboard17} layout={{ x: 1500, y: 2600 }} />
      <Storyboard id="Spark" name="13 · Spark · modern" component={Storyboard18} layout={{ x: 3000, y: 2600 }} />
      <Storyboard id="Merge" name="14 · Merge · modern" component={Storyboard19} layout={{ x: 4500, y: 2600 }} />
      <Storyboard id="Offbeat" name="15 · Split · modern" component={Storyboard20} layout={{ x: 6000, y: 2600 }} />
      {/* Kit family */}
      <Storyboard id="Workspace" name="16 · Workspace · Kit family" component={Storyboard21} layout={{ x: 0, y: 3900 }} />
      <Storyboard id="Tabs" name="17 · Tabs · Kit family" component={Storyboard22} layout={{ x: 1500, y: 3900 }} />
      <Storyboard id="Render" name="18 · Render · Kit family" component={Storyboard23} layout={{ x: 3000, y: 3900 }} />
      <Storyboard id="Source" name="19 · Source · Kit family" component={Storyboard24} layout={{ x: 4500, y: 3900 }} />
      <Storyboard
        id="LabelEcho"
        component={LabelEcho}
        layout={{ x: -736, y: 0 }}
      />
      <Storyboard
        id="LabelKit"
        component={LabelKit}
        layout={{ x: -736, y: 1300 }}
      />
      <Storyboard
        id="LabelArch"
        component={LabelArch}
        layout={{ x: -736, y: 2600 }}
      />
      <Storyboard
        id="LabelWorkspace"
        component={LabelWorkspace}
        layout={{ x: -736, y: 3900 }}
      />
    </Canvas>
  );
}
