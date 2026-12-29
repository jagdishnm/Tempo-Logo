// FLOW — modern set. Flat, one colour, shown on its construction lines.
import { FlowArt, Construct, FlatTile } from "./Modern";
import { LogoPage } from "./Template";

export default function Storyboard17() {
  return (
    <LogoPage
      n={12}
      name="Flow"
      line="Design pours into code."
      why="the curved arm is the drawn side, the square arm carries a code prompt, and both end in one stem."
      mood="constructed monogram"
      principle="continuity · two arcs of one 26-unit circle"
      layout="top"
      tone="modern"
      stage="radial-gradient(#565656 1px, rgba(14,14,14,0) 1.1px) 0 0 / 28px 28px, #0E0E0E"
      heroArt={(s) => (
        <Construct size={s * 0.96} line="rgba(244,241,234,.22)" guides={{ v: [10, 36, 62, 90], h: [12, 38, 88], c: [[64, 38, 26], [88, 64, 26]] }}>
          <FlowArt c="#F4F1EA" />
        </Construct>
      )}
      icon={(s) => (
        <FlatTile size={s}>
          <FlowArt c="#F4F1EA" />
        </FlatTile>
      )}
      mark={
        <svg width="40" height="40" viewBox="0 0 100 100" style={{ display: "block" }}>
          <FlowArt c="#F4F1EA" />
        </svg>
      }
    />
  );
}
