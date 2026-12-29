// WINK — playful, stage top.
import { WinkArt } from "./Marks";
import { LogoPage, Tile } from "./Template";

export default function Storyboard10() {
  return (
    <LogoPage
      n={9}
      name="Wink"
      line="Tempo's agent, with a face."
      why="Tempo has AI agents that work beside you, and this gives them a friendly face made from a caret and a dot."
      mood="tension / balance"
      principle="closure · bar : nose = 1.618 : 1"
      layout="top"
      tone="playful"
      stage="radial-gradient(75% 150% at 50% -30%, #FF898C 0%, #9B3BF6 34%, #1C1523 68%, #0E0E0E 100%)"
      icon={(s) => (
        <Tile size={s}>
          <WinkArt />
        </Tile>
      )}
      mark={
        <svg width="40" height="40" viewBox="0 0 100 100" style={{ display: "block" }}>
          <WinkArt />
        </svg>
      }
    />
  );
}
