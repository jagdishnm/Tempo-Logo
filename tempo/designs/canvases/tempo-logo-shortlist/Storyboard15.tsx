// THE CURVE — professional, stage center.
import { CurveBack } from "./Marks";
import { LogoPage, Tile } from "./Template";

export default function Storyboard15() {
  return (
    <LogoPage
      n={5}
      name="The Curve"
      line="Two paths, one for design and one for code."
      why="drawn as vector paths with their anchor nodes showing, the way a path looks when you edit it on a design canvas."
      mood="convergence"
      principle="continuity · symmetry · each curve fills a golden rectangle"
      layout="center"
      tone="professional"
      stage="#0E0E0E"
      icon={(s) => (
        <Tile size={s}>
          <CurveBack />
        </Tile>
      )}
      mark={
        <svg width="40" height="40" viewBox="0 0 100 100" style={{ display: "block" }}>
          <CurveBack />
        </svg>
      }
    />
  );
}
