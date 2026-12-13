/*
 * CardSky: a card's own small sky, filling the card behind its content (the card must be `relative isolate`
 * and clip its corners). Page colour, the blue glow rising from the bottom (--demo-glow) and its own twinkling
 * stars on black that fade out towards the bottom (Starfield, --hero-fade), so the top of the card is deep.
 *  - `shade`: a dark blurred oval over the top (--hero-shade), --spacing-demo-shade-top above the card.
 *  - `grain`: a still film grain over the glow (--grain at --grain-strength).
 */
import { Starfield } from "@/components/Starfield/Starfield";
import styles from "./CardSky.module.css";

export function CardSky({ shade = false, grain = false }: { shade?: boolean; grain?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1 overflow-hidden bg-page">
      <div className={`${styles.glow} absolute inset-0`} />
      {grain && <div className={`${styles.grain} absolute inset-0`} />}
      {shade && (
        <div
          className={`${styles.shade} absolute inset-x-0 -top-demo-shade-top mx-auto h-hero-shade-h w-hero-shade-w rounded-full`}
        />
      )}
      <div className={`${styles.stars} absolute inset-0 bg-black`}>
        <Starfield />
      </div>
    </div>
  );
}
