// WORKSPACE — Kit family, second round, playful.
import { WorkspaceArt } from "./KitFamily";
import { LogoPage, Tile } from "./Template";

export default function Storyboard21() {
  return (
    <LogoPage
      n={16}
      name="Workspace"
      line="Two panels, and the canvas between them is the T."
      why="it is the product's own screen in three shapes, and the letter is the part you work in."
      mood="modular form + flow"
      principle="figure and ground · closure"
      layout="right"
      tone="playful"
      stage="radial-gradient(120% 78% at 50% 112%, #FF898C 0%, #9B3BF6 36%, #1C1523 70%, #0E0E0E 100%)"
      icon={(s) => (
        <Tile size={s}>
          <WorkspaceArt />
        </Tile>
      )}
      mark={
        <svg width="40" height="40" viewBox="0 0 100 100" style={{ display: "block" }}>
          <WorkspaceArt />
        </svg>
      }
    />
  );
}
