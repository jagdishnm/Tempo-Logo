// SOURCE — Kit family, second round, playful.
import { SourceArt } from "./KitFamily";
import { LogoPage, Tile } from "./Template";

export default function Storyboard24() {
  return (
    <LogoPage
      n={19}
      name="Source"
      line="A design frame, standing on its code."
      why="in Tempo the design on the canvas is the real code, so the frame and the lines under it are one letter."
      mood="modular form + flow"
      principle="proximity · common region · similarity"
      layout="top"
      tone="playful"
      stage="radial-gradient(75% 150% at 50% -30%, #FF898C 0%, #9B3BF6 34%, #1C1523 68%, #0E0E0E 100%)"
      icon={(s) => (
        <Tile size={s}>
          <SourceArt />
        </Tile>
      )}
      mark={
        <svg width="40" height="40" viewBox="0 0 100 100" style={{ display: "block" }}>
          <SourceArt />
        </svg>
      }
    />
  );
}
