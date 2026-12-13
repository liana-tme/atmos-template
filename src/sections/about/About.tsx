/*
 * About (home, after the hero). One screen tall, no background of its own: it scrolls over the hero's sky.
 * In the middle, one large light statement (About text style, centred, at most --spacing-about-text wide)
 * whose words turn from grey to white one after another as it rises up the screen (WordReveal).
 * After it: an empty scroll room (about-space) in which only the sky changes.
 */
import { ScrollSpace } from "@/components/ScrollSteps/ScrollSteps";
import { WordReveal } from "@/components/WordReveal/WordReveal";
import type { AboutContent } from "./content";

export function About({ content }: { content: AboutContent }) {
  return (
    <>
      <section
        id="about"
        aria-label="About"
        className="relative z-1 flex h-screen items-center justify-center px-section-x py-about-y"
      >
        <WordReveal text={content.text} className="type-about w-full max-w-about-text text-center" />
      </section>
      <ScrollSpace id="about-space" />
    </>
  );
}
