/*
 * SpherePage: the frame of the short pages (waitlist, thanks). Everything centred, padding
 * --spacing-sphere-page-top on top, --spacing-sphere-page-bottom below, --spacing-section-x at the sides;
 * the content and the sphere --spacing-sphere-page-gap apart.
 *  - Content (up to --spacing-sphere-page-content): the heading — the tag, --spacing-sphere-page-heading below it the
 *    title in Heading 1 (up to --spacing-sphere-page-title unless the page sets its own) and --spacing-sphere-page-text below that the line in S,
 *    secondary (up to --spacing-sphere-page-line), then `actions` (if any) --spacing-sphere-page-heading lower;
 *    then `children` (if any), --spacing-sphere-page-parts apart.
 *  - The particle sphere (--spacing-sphere-page-sphere unless the page sets its own), fading out at its bottom.
 *  - Its own sky behind everything: PageSky with the dark oval.
 */
import type { ReactNode } from "react";
import { ParticleSphere } from "@/components/ParticleSphere/ParticleSphere";
import { Tag } from "@/components/Tag/Tag";
import { PageSky, pageSkyStyles as styles } from "@/components/PageSky/PageSky";

export type SpherePageText = {
  /** The small label above the title. */
  tag: string;
  /** The page title, a few words. */
  title: string;
  /** One or two short lines under it. */
  text: string;
};

export function SpherePage({
  content,
  actions,
  children,
  titleClass = "max-w-sphere-page-title",
  sphereClass = "size-sphere-page-sphere",
}: {
  content: SpherePageText;
  /** Sits in the heading, under the line (social buttons). */
  actions?: ReactNode;
  /** Sits under the heading (a form). */
  children?: ReactNode;
  /** The title's widest size (a max-w-* token class). */
  titleClass?: string;
  /** The sphere's size (a size-* token class). */
  sphereClass?: string;
}) {
  return (
    <section className="relative isolate flex flex-col items-center gap-sphere-page-gap overflow-hidden bg-page px-section-x pt-sphere-page-top pb-sphere-page-bottom">
      <PageSky shade />

      <div className="flex w-full max-w-sphere-page-content flex-col items-center gap-sphere-page-parts text-center">
        <div className="flex w-full flex-col items-center gap-sphere-page-heading">
          <Tag>{content.tag}</Tag>
          <div className="flex w-full flex-col items-center gap-sphere-page-text">
            <h1 className={`type-h1 ${titleClass} text-balance`}>{content.title}</h1>
            <p className="type-s max-w-sphere-page-line text-balance text-text-secondary">{content.text}</p>
          </div>
          {actions}
        </div>
        {children}
      </div>

      <div className={`${styles.fade} ${sphereClass} shrink-0`}>
        <ParticleSphere />
      </div>
    </section>
  );
}
