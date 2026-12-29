// ALLEGRO — playful, stage left.
import { LogoPage } from "./Template";
import { BoldIcon, allegro, K, Mark } from "./shared";

export default function Storyboard5() {
  return (
    <LogoPage
      n={7}
      name="Allegro"
      line="Canvas frames, one after another."
      why="storyboards stacked on a Tempo canvas, with the T on the front one."
      mood="layers / system"
      principle="common fate · each frame is a golden rectangle"
      layout="left"
      tone="playful"
      stage="radial-gradient(70% 60% at 50% 52%, #321D43 0%, #1C1523 48%, #0E0E0E 100%)"
      icon={(s) => <BoldIcon id="curve" size={s} />}
      mark={<Mark draw={allegro} size={40} color={K.cream} />}
    />
  );
}
