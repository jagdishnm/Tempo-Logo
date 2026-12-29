// TABS — Kit family, second round, playful.
import { TabsArt } from "./KitFamily";
import { LogoPage, Tile } from "./Template";

export default function Storyboard22() {
  return (
    <LogoPage
      n={17}
      name="Tabs"
      line="Three tabs, and the open one is the stem."
      why="canvases, docs and issues all open as tabs in Tempo, and this is that tab bar with one of them open."
      mood="modular form + flow"
      principle="similarity · continuity · familiarity"
      layout="left"
      tone="playful"
      stage="radial-gradient(80% 70% at 50% 50%, #6808C3 0%, #321D43 52%, #0E0E0E 100%)"
      icon={(s) => (
        <Tile size={s}>
          <TabsArt />
        </Tile>
      )}
      mark={
        <svg width="40" height="40" viewBox="0 0 100 100" style={{ display: "block" }}>
          <TabsArt />
        </svg>
      }
    />
  );
}
