/*
 * Footer (every page). Rounded on top (--radius-card), over its own sky: page colour, the dark blurred oval over
 * the top (--hero-shade), the blurred blue glow rising from below (--footer-glow) and twinkling stars fading out
 * towards the bottom. Padding --spacing-footer-top on top, --spacing-footer-x elsewhere; content up to --spacing-content,
 * in three parts --spacing-footer-parts apart:
 *  - the contact (title in Heading 6, a line in S secondary, then "Contact Us →" in S bold, secondary, over a thin
 *    --color-white-24 line) and the link columns (title in M bold, links in S, secondary) — side by side on desktop,
 *    stacked from tablet down; three columns, two on phones;
 *  - the big wordmark across the whole width (FitText, accent fading out at the bottom);
 *  - the bottom line: the copyright (S, secondary) and the credit ("Created by", the author's round photo with a
 *    thin muted ring, the name as a link) — on one line, stacked on phones.
 * Hover (--motion-link): links turn white; Contact Us and the author's name also grow an accent line across under them.
 */
import Image from "next/image";
import { FitText } from "@/components/FitText/FitText";
import { Icon } from "@/components/Icon/Icon";
import { Starfield } from "@/components/Starfield/Starfield";
import type { FooterContent, FooterLink } from "./content";
import styles from "./Footer.module.css";

function external(link: FooterLink) {
  return link.newTab ? { target: "_blank", rel: "noopener" } : {};
}

export function Footer({ content }: { content: FooterContent }) {
  const { contact, credit } = content;
  return (
    <footer className="relative z-1 isolate flex justify-center overflow-hidden rounded-t-card px-footer-x pt-footer-top pb-footer-x">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1 overflow-hidden bg-page">
        <div
          className={`${styles.glow} absolute -inset-x-hero-glow-x -bottom-hero-glow-bottom h-footer-glow-h`}
        />
        <div
          className={`${styles.shade} absolute inset-x-0 -top-demo-shade-top mx-auto h-hero-shade-h w-hero-shade-w rounded-full`}
        />
        <div className={`${styles.stars} absolute inset-0`}>
          <Starfield />
        </div>
      </div>

      <div className="flex w-full max-w-content flex-col gap-footer-parts">
        <div className="flex flex-col gap-footer-details lg:flex-row">
          <div className="flex flex-1 flex-col items-start gap-footer-contact">
            <div className="flex flex-col gap-footer-text">
              <h2 className="type-h6">{contact.title}</h2>
              <p className="type-s max-w-footer-intro text-balance text-text-secondary">{contact.text}</p>
            </div>
            <a
              href={contact.link.href}
              {...external(contact.link)}
              className={`${styles.link} type-s-bold flex flex-col gap-footer-underline text-text-secondary`}
            >
              <span className="flex items-center gap-ui-m">
                {contact.link.label}
                <span className="flex size-footer-arrow items-center justify-center">
                  <Icon name="arrow-right" className="size-footer-arrow-icon" />
                </span>
              </span>
              <span aria-hidden="true" className="h-hairline w-full bg-white-24">
                <span className={`${styles.line} block h-full bg-accent`} />
              </span>
            </a>
          </div>

          <nav
            aria-label="Footer"
            className="grid flex-1 grid-cols-2 gap-x-footer-cols-x gap-y-footer-cols-y md:grid-cols-3"
          >
            {content.columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-footer-text">
                <h2 className="type-m-bold">{column.title}</h2>
                <ul className="flex flex-col items-start gap-footer-links">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} {...external(link)} className={`${styles.link} type-s block text-text-secondary`}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <FitText className={styles.wordmark}>{content.wordmark}</FitText>

        <div className="flex flex-col items-start gap-footer-bar-gap pt-footer-bar md:flex-row md:items-end md:justify-between">
          <p className="type-s text-text-secondary">{content.copyright}</p>
          <p className="type-s flex items-center gap-footer-credit text-text-secondary">
            {credit.prefix}
            <span className="relative size-footer-avatar shrink-0 overflow-hidden rounded-full">
              <Image src={credit.photo.src} alt={credit.photo.alt} fill sizes="28px" className="object-cover" />
              <span aria-hidden="true" className="absolute inset-0 rounded-full inset-ring inset-ring-text-muted" />
            </span>
            <a
              href={credit.href}
              target="_blank"
              rel="noopener"
              className={`${styles.link} relative flex flex-col text-text-primary`}
            >
              {credit.name}
              <span aria-hidden="true" className="absolute inset-x-0 -bottom-hairline h-hairline">
                <span className={`${styles.line} block h-full bg-accent`} />
              </span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
