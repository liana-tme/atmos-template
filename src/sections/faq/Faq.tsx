/*
 * FAQ (home, after Global Stats). No background of its own: it scrolls over the hero's sky.
 * Centred heading (tag, title in Heading 2 at most --spacing-faq-title, subtitle — otherwise as Demo's), then,
 * --spacing-faq-content apart, a clear frame (at most --spacing-faq wide, rounded --radius-card, thin
 * --color-white-6 outline, the sky blurred behind it, padding and gap --spacing-faq-pad) holding:
 *  - the questions (Questions): one open at a time;
 *  - a note (dark --color-black-40, thin --color-white-8 outline, rounded --radius-ui): a question (S), a line
 *    (XS, muted) and the e-mail link (S bold, underlined).
 */
import { Tag } from "@/components/Tag/Tag";
import type { FaqContent } from "./content";
import styles from "./Faq.module.css";
import { Questions } from "./Questions";

export function Faq({ content }: { content: FaqContent }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative z-1 flex justify-center px-section-x py-section-y">
      <div className="flex w-full max-w-content flex-col items-center gap-faq-content">
        <div className="flex w-full max-w-demo-heading flex-col items-center gap-demo-heading-gap text-center">
          <Tag>{content.tag}</Tag>
          <h2 id="faq-title" className="type-h2 max-w-faq-title text-balance">
            {content.title}
          </h2>
          <p className="type-s max-w-demo-subtitle text-balance text-text-secondary">{content.subtitle}</p>
        </div>

        <div className="flex w-full max-w-faq flex-col gap-faq-pad rounded-card p-faq-pad inset-ring inset-ring-white-6 backdrop-blur-faq">
          <Questions items={content.items} />

          <div className="flex flex-col items-start gap-faq-pad rounded-ui bg-black-40 p-faq-pad inset-ring inset-ring-white-8">
            <div className="flex flex-col gap-faq-note-gap">
              <p className="type-s max-w-faq-note text-balance">{content.note.title}</p>
              <p className="type-xs max-w-faq-note text-balance text-text-muted">{content.note.text}</p>
            </div>
            <a
              href={`mailto:${content.note.email}`}
              className={`${styles.email} type-s-bold`}
            >
              {content.note.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
