// One guidelines deck per logo. Each deck reuses that logo's own storyboard file from the shortlist canvas, so the
// mark, its name and its story stay in one place; here the same file is asked for its guidelines instead.
import type { ComponentType } from "react";
import { GuideCtx, LookCtx } from "../tempo-logo-shortlist/ctx";
import Storyboard2 from "../tempo-logo-shortlist/Storyboard2";
import Storyboard3 from "../tempo-logo-shortlist/Storyboard3";
import Storyboard13 from "../tempo-logo-shortlist/Storyboard13";
import Storyboard14 from "../tempo-logo-shortlist/Storyboard14";
import Storyboard15 from "../tempo-logo-shortlist/Storyboard15";
import Storyboard4 from "../tempo-logo-shortlist/Storyboard4";
import Storyboard5 from "../tempo-logo-shortlist/Storyboard5";
import Storyboard7 from "../tempo-logo-shortlist/Storyboard7";
import Storyboard10 from "../tempo-logo-shortlist/Storyboard10";
import Storyboard12 from "../tempo-logo-shortlist/Storyboard12";
import Storyboard16 from "../tempo-logo-shortlist/Storyboard16";
import Storyboard17 from "../tempo-logo-shortlist/Storyboard17";
import Storyboard18 from "../tempo-logo-shortlist/Storyboard18";
import Storyboard19 from "../tempo-logo-shortlist/Storyboard19";
import Storyboard20 from "../tempo-logo-shortlist/Storyboard20";
import Storyboard21 from "../tempo-logo-shortlist/Storyboard21";
import Storyboard22 from "../tempo-logo-shortlist/Storyboard22";
import Storyboard23 from "../tempo-logo-shortlist/Storyboard23";
import Storyboard24 from "../tempo-logo-shortlist/Storyboard24";

const guide = (Board: ComponentType) =>
  function Guide() {
    return (
      <GuideCtx.Provider value={true}>
        <Board />
      </GuideCtx.Provider>
    );
  };

export const GuidePrompt = guide(Storyboard2);
export const GuideHorizon = guide(Storyboard3);
export const GuideFuse = guide(Storyboard13);
export const GuidePulse = guide(Storyboard14);
export const GuideCurve = guide(Storyboard15);
export const GuideKit = guide(Storyboard4);
export const GuideAllegro = guide(Storyboard5);
export const GuideBeats = guide(Storyboard7);
export const GuideWink = guide(Storyboard10);
export const GuideBuddy = guide(Storyboard12);
export const GuideSelect = guide(Storyboard16);
export const GuideFlow = guide(Storyboard17);
export const GuideSpark = guide(Storyboard18);
export const GuideMerge = guide(Storyboard19);
export const GuideSplit = guide(Storyboard20);
export const GuideWorkspace = guide(Storyboard21);
export const GuideTabs = guide(Storyboard22);
export const GuideRender = guide(Storyboard23);
export const GuideSource = guide(Storyboard24);

// Three premium directions for Buddy, shown side by side so one can be chosen.
const lookOf = (look: string) =>
  function Look() {
    return (
      <GuideCtx.Provider value={true}>
        <LookCtx.Provider value={look}>
          <Storyboard12 />
        </LookCtx.Provider>
      </GuideCtx.Provider>
    );
  };
export const LookA = lookOf("A");
export const LookB = lookOf("B");
export const LookC = lookOf("C");
