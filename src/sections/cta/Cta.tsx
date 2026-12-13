/*
 * CTA (home, last before the footer). No background of its own: it scrolls over the hero's sky.
 * One large card (rounded --radius-card, thin --color-white-6 outline, clipped) with its own small sky (CardSky with
 * the dark oval), padding --spacing-cta-top on top and --spacing-window-pad elsewhere, --spacing-demo-gap between:
 *  - the heading, centred, --spacing-cta-heading-gap apart: tag, title (Heading 2, at most --spacing-cta-title) and
 *    the white button;
 *  - the picture of the app's overview (OverviewWindow). Phones: it keeps its width and the card crops it at the right.
 */
import { Button } from "@/components/Button/Button";
import { CardSky } from "@/components/CardSky/CardSky";
import { Tag } from "@/components/Tag/Tag";
import type { CtaContent } from "./content";
import { OverviewWindow } from "./OverviewWindow";

export function Cta({ content }: { content: CtaContent }) {
  return (
    <section id="cta" aria-labelledby="cta-title" className="relative z-1 flex justify-center px-section-x py-section-y">
      <div className="relative isolate flex w-full max-w-content flex-col items-start gap-demo-gap overflow-hidden rounded-card px-window-pad pt-cta-top pb-window-pad inset-ring inset-ring-white-6 md:items-center">
        <CardSky shade />
        <div className="relative z-1 flex w-full max-w-demo-heading flex-col items-center gap-cta-heading-gap self-center text-center">
          <Tag>{content.tag}</Tag>
          <h2 id="cta-title" className="type-h2 max-w-cta-title text-balance">
            {content.title}
          </h2>
          <Button content={content.button} look="white" />
        </div>
        <OverviewWindow content={content.window} />
      </div>
    </section>
  );
}
