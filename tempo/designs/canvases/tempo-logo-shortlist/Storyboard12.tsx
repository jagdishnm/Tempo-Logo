// BUDDY — playful, stage left.
import { BuddyArt } from "./Marks";
import { LogoPage, Tile } from "./Template";

export default function Storyboard12() {
  return (
    <LogoPage
      n={10}
      name="Buddy"
      line="A teammate, with its cursor."
      why="people and agents share one Tempo canvas, each with a cursor; this is the T as one of them."
      mood="star / focus"
      principle="figure and ground · head is 2.618 : 1"
      layout="left"
      tone="playful"
      stage="radial-gradient(110% 80% at 0% 50%, #9B3BF6 0%, #321D43 46%, #0E0E0E 100%)"
      icon={(s) => (
        <Tile size={s}>
          <BuddyArt />
        </Tile>
      )}
      mark={
        <svg width="40" height="40" viewBox="0 0 100 100" style={{ display: "block" }}>
          <BuddyArt />
        </svg>
      }
    />
  );
}
