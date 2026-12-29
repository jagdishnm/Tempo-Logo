// THE KIT — playful, stage right.
import { LogoPage } from "./Template";
import { BoldIcon, kit, K, Mark } from "./shared";

export default function Storyboard4() {
  return (
    <LogoPage
      n={6}
      name="The Kit"
      line="Five components, one T."
      why="Tempo's canvas is built from real production components, and so is this letter."
      mood="modular form + flow"
      principle="closure · proximity · long bar : short bar = 1.618 : 1"
      layout="right"
      tone="playful"
      stage="radial-gradient(120% 78% at 50% 112%, #FF898C 0%, #9B3BF6 36%, #1C1523 70%, #0E0E0E 100%)"
      icon={(s) => <BoldIcon id="kit" size={s} />}
      mark={<Mark draw={kit} size={40} color={K.cream} />}
    />
  );
}
