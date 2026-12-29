// HORIZON — professional, stage top.
import { LogoPage } from "./Template";
import { BoldIcon, horizon, K, Mark } from "./shared";

export default function Storyboard3() {
  return (
    <LogoPage
      n={2}
      name="Horizon"
      line="The light from tempo.new, falling on the canvas."
      why="the glow is from the product's home page and the ground under it is the dot grid of a Tempo canvas."
      mood="modular form + flow"
      principle="continuity · the T is 1.618 : 1, wide to tall"
      layout="top"
      tone="professional"
      stage="radial-gradient(70% 130% at 50% 115%, #321D43 0%, #1C1523 50%, #0E0E0E 100%)"
      icon={(s) => <BoldIcon id="horizon" size={s} />}
      mark={<Mark draw={horizon} size={40} color={K.cream} />}
    />
  );
}
