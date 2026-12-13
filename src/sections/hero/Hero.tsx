/*
 * Hero (home, first screen). One screen tall; it stays in place while the rest of the page scrolls over it,
 * so its sky (stars, glow, sphere) is the backdrop of the whole home page.
 *
 * Layers, back to front:
 *  1. Blue glow rising from the bottom (--hero-glow), overhanging the sides; it sinks a little as About scrolls in.
 *  2. A large dark blurred oval over the top (--hero-shade).
 *  3. Stars on black, fading out towards the bottom so the glow shows through; they turn and grow, step by step,
 *     all the way down the page (--scroll-hero-stars).
 *  4. The particle sphere, centred, --spacing-hero-sphere-bottom above the bottom, fading out at its own bottom.
 *     On load it rises in; while scrolling it shrinks, (desktop) moves left, and fades away by the Demo section.
 *  5. The title line (Heading 1 Home: right-aligned, centred on phones) and the wordmark filling the width,
 *     in a grey-to-blue gradient that brightens against the glow behind it (colour dodge).
 *     On load they rise in on a soft spring; scrolling into the page they fade and shrink a touch.
 * After the hero: an empty scroll room (intro-space) in which the title fades out.
 */
import { FitText } from "@/components/FitText/FitText";
import { ParticleSphere } from "@/components/ParticleSphere/ParticleSphere";
import { ScrollSpace, ScrollSteps } from "@/components/ScrollSteps/ScrollSteps";
import { Starfield } from "@/components/Starfield/Starfield";
import type { HeroContent } from "./content";
import styles from "./Hero.module.css";

export function Hero({ content }: { content: HeroContent }) {
  return (
    <>
      <section className="sticky top-0 z-1 flex h-screen flex-col items-center justify-end overflow-hidden bg-page px-section-x pt-hero-top pb-hero-bottom">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-page">
          <ScrollSteps
            steps="--scroll-hero-glow"
            className={`${styles.glow} absolute -inset-x-hero-glow-x -bottom-hero-glow-bottom h-hero-glow-h`}
          />
          <div
            className={`${styles.shade} absolute inset-x-0 -top-hero-shade-top mx-auto h-hero-shade-h w-hero-shade-w rounded-full`}
          />
          <ScrollSteps steps="--scroll-hero-stars" className={`${styles.stars} absolute inset-0 bg-black`}>
            <Starfield />
          </ScrollSteps>
          <ScrollSteps
            steps="--scroll-hero-sphere"
            className="absolute inset-x-0 bottom-hero-sphere-bottom mx-auto size-hero-sphere"
          >
            <div className={`${styles.sphereIn} ${styles.fade} size-full`}>
              <ParticleSphere />
            </div>
          </ScrollSteps>
        </div>

        <ScrollSteps steps="--scroll-hero-title" className={`${styles.title} relative w-full max-w-content`}>
          <div className={`${styles.titleIn} flex flex-col gap-hero-gap`}>
            <div className="flex justify-center px-hero-title-x md:justify-end">
              <h1 className="type-h1-home max-w-hero-title flex-1 text-center md:text-right">{content.title}</h1>
            </div>
            <FitText className={styles.wordmark}>{content.wordmark}</FitText>
          </div>
        </ScrollSteps>
      </section>
      <ScrollSpace id="intro-space" />
    </>
  );
}
