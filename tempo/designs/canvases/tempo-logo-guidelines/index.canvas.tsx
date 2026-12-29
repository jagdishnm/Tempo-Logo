import { Canvas, Storyboard } from "tempo-sdk/canvas";
import { GuidePrompt as GuidePrompt2 } from "./Guides";
import { GuideHorizon as GuideHorizon2 } from "./Guides";
import { GuideFuse as GuideFuse2 } from "./Guides";
import { GuidePulse as GuidePulse2 } from "./Guides";
import { GuideCurve as GuideCurve2 } from "./Guides";
import { GuideKit as GuideKit2 } from "./Guides";
import { GuideAllegro as GuideAllegro2 } from "./Guides";
import { GuideBeats as GuideBeats2 } from "./Guides";
import { GuideWink as GuideWink2 } from "./Guides";
import { GuideBuddy as GuideBuddy2 } from "./Guides";
import { GuideSelect as GuideSelect2 } from "./Guides";
import { GuideFlow as GuideFlow2 } from "./Guides";
import { GuideSpark as GuideSpark2 } from "./Guides";
import { GuideMerge as GuideMerge2 } from "./Guides";
import { GuideSplit as GuideSplit2 } from "./Guides";
import { GuideWorkspace as GuideWorkspace2 } from "./Guides";
import { GuideTabs as GuideTabs2 } from "./Guides";
import { GuideRender as GuideRender2 } from "./Guides";
import { GuideSource as GuideSource2 } from "./Guides";

import LabelGuideBuddy from "./LabelGuideBuddy";
import LabelGuideHorizon from "./LabelGuideHorizon";

export default function TempoLogoGuidelinesCanvas() {
  return (
    <Canvas name="Tempo Logo Guidelines" backgroundColor="#232323">
      <Storyboard
        id="GuidePrompt"
        name="08 · Prompt"
        component={GuidePrompt2}
        layout={{ x: 6000, y: 22677 }}
      />
      <Storyboard
        id="GuideHorizon"
        name="01 · Horizon"
        component={GuideHorizon2}
        layout={{ x: 0, y: 18877 }}
      />
      <Storyboard
        id="GuideFuse"
        name="02 · Fuse"
        component={GuideFuse2}
        layout={{ x: 6000, y: 18877 }}
      />
      <Storyboard
        id="GuidePulse"
        name="03 · Pulse"
        component={GuidePulse2}
        layout={{ x: 12000, y: 18877 }}
      />
      <Storyboard
        id="GuideCurve"
        name="04 · The Curve"
        component={GuideCurve2}
        layout={{ x: 0, y: 20777 }}
      />
      <Storyboard
        id="GuideKit"
        name="05 · The Kit"
        component={GuideKit2}
        layout={{ x: 6000, y: 20777 }}
      />
      <Storyboard
        id="GuideAllegro"
        name="Best 2 · Allegro"
        component={GuideAllegro2}
        layout={{ x: 0, y: 2800 }}
      />
      <Storyboard
        id="GuideBeats"
        name="06 · Beats"
        component={GuideBeats2}
        layout={{ x: 12000, y: 20777 }}
      />
      <Storyboard
        id="GuideWink"
        name="07 · Wink"
        component={GuideWink2}
        layout={{ x: 0, y: 22677 }}
      />
      <Storyboard
        id="GuideBuddy"
        name="10 · Buddy"
        component={GuideBuddy2}
        layout={{ x: 0, y: 24577 }}
      />
      <Storyboard
        id="GuideSelect"
        name="Best 4 · Select"
        component={GuideSelect2}
        layout={{ x: 0, y: 8400 }}
      />
      <Storyboard
        id="GuideFlow"
        name="Best 3 · Flow"
        component={GuideFlow2}
        layout={{ x: 0, y: 5600 }}
      />
      <Storyboard
        id="GuideSpark"
        name="09 · Spark"
        component={GuideSpark2}
        layout={{ x: 12000, y: 22677 }}
      />
      <Storyboard
        id="GuideMerge"
        name="Best 5 · Merge"
        component={GuideMerge2}
        layout={{ x: 0, y: 11200 }}
      />
      <Storyboard
        id="GuideSplit"
        name="11 · Split"
        component={GuideSplit2}
        layout={{ x: 6000, y: 24577 }}
      />
      <Storyboard
        id="GuideWorkspace"
        name="Best 1 · Workspace"
        component={GuideWorkspace2}
        layout={{ x: 0, y: 0 }}
      />
      <Storyboard
        id="GuideTabs"
        name="12 · Tabs"
        component={GuideTabs2}
        layout={{ x: 12000, y: 24577 }}
      />
      <Storyboard
        id="GuideRender"
        name="13 · Render"
        component={GuideRender2}
        layout={{ x: 0, y: 26477 }}
      />
      <Storyboard
        id="GuideSource"
        name="14 · Source"
        component={GuideSource2}
        layout={{ x: 6000, y: 26477 }}
      />
      <Storyboard
        id="LabelGuideBuddy"
        component={LabelGuideBuddy}
        layout={{ x: -736, y: 0 }}
      />
      <Storyboard
        id="LabelGuideHorizon"
        component={LabelGuideHorizon}
        layout={{ x: -736, y: 18877 }}
      />
    </Canvas>
  );
}
