/*
 * Legal (the /legal/<slug> pages). Padding --spacing-legal-top on top, --spacing-legal-bottom below,
 * --spacing-section-x at the sides, over PageSky (no oval). One text column (up to --spacing-legal-content),
 * left-aligned, three parts --spacing-legal-parts apart:
 *  - the heading: the version (S, accent), a small dot (--color-text-placeholder) and the date (S, secondary),
 *    --spacing-legal-meta apart; --spacing-legal-heading below, the title (Heading 1, up to --spacing-legal-title);
 *  - a thin line (--color-white-20);
 *  - the text: the intro (Heading 6), then --spacing-legal-intro lower the sections — each a title (Heading 5,
 *    --spacing-legal-section above all but the first) followed by paragraphs (M, --spacing-legal-paragraph above)
 *    and bullet lists (M, --spacing-legal-list above, items touching, text --spacing-legal-bullet in).
 *    Links are underlined, Medium.
 */
import { PageSky } from "@/components/PageSky/PageSky";
import type { LegalPage, LegalParagraph } from "./content";
import styles from "./Legal.module.css";

function Paragraph({ value }: { value: LegalParagraph }) {
  if (typeof value === "string") return <>{value}</>;
  return (
    <>
      {value.text}
      <a href={value.link.href} className="font-medium underline">
        {value.link.label}
      </a>
      {value.after}
    </>
  );
}

export function Legal({ page }: { page: LegalPage }) {
  return (
    <section className="relative isolate flex justify-center overflow-hidden bg-page px-section-x pt-legal-top pb-legal-bottom">
      <PageSky />
      <article className="flex w-full max-w-legal-content flex-col gap-legal-parts">
        <header className="flex flex-col gap-legal-heading">
          <p className="type-s flex items-center gap-legal-meta">
            <span className="text-accent">{page.version}</span>
            <span aria-hidden="true" className="size-legal-dot rounded-full bg-text-placeholder" />
            <span className="text-text-secondary">{page.date}</span>
          </p>
          <h1 className="type-h1 max-w-legal-title text-balance">{page.title}</h1>
        </header>
        <hr className="h-hairline border-0 bg-white-20" />
        <div className="flex flex-col gap-legal-intro">
          <p className="type-h6 text-pretty">{page.intro}</p>
          <div className={styles.text}>
            {page.sections.map((section) => (
              <section key={section.title}>
                <h2 className="type-h5">{section.title}</h2>
                {section.blocks.map((block, i) =>
                  Array.isArray(block) ? (
                    <ul key={i} className="type-m">
                      {block.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={i} className="type-m text-pretty">
                      <Paragraph value={block} />
                    </p>
                  ),
                )}
              </section>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}
