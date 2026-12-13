/*
 * PageSky: the sky behind the inner pages' content (fills its section, behind everything).
 * Page colour; the blue glow rising from the bottom (--hero-glow, --spacing-hero-glow-h tall,
 * --spacing-hero-glow-bottom below, overhanging --spacing-hero-glow-x); with `shade`, the dark blurred oval over
 * the top, placed as in the home hero (--hero-shade); and stars on black over all of it, fading out towards the
 * bottom (--hero-fade), so the top is black and the glow shows only low down.
 */
import { Starfield } from "@/components/Starfield/Starfield";
import styles from "./PageSky.module.css";

export { styles as pageSkyStyles };

export function PageSky({ shade = false }: { shade?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1 overflow-hidden bg-page">
      <div className={`${styles.glow} absolute -inset-x-hero-glow-x -bottom-hero-glow-bottom h-hero-glow-h`} />
      {shade && (
        <div
          className={`${styles.shade} absolute inset-x-0 -top-hero-shade-top mx-auto h-hero-shade-h w-hero-shade-w rounded-full`}
        />
      )}
      <div className={`${styles.fade} absolute inset-0 bg-black`}>
        <Starfield />
      </div>
    </div>
  );
}
