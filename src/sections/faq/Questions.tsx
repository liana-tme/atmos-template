"use client";

/*
 * The FAQ questions: one open at a time (opening one closes the other; pressing an open one closes it).
 * A question is a button (S: M bold) with a + / − in a round box at the right; its answer (S, secondary) grows
 * open below, fading in from --spacing-faq-answer-from to the right, while the + turns into − — all in --motion-faq
 * with --ease-spring-faq. Thin --color-white-6 lines between the questions.
 */
import { Fragment, useId, useState } from "react";
import type { FaqItem } from "./content";
import styles from "./Faq.module.css";

export function Questions({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState(-1);
  const id = useId();

  return (
    <div className="flex w-full flex-col gap-faq-divider">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <Fragment key={item.question}>
            {i > 0 && <hr className="h-px w-full border-0 bg-white-6" />}
            <div className={`${styles.item} flex flex-col p-faq-pad`} data-open={isOpen || undefined}>
              <h3>
                <button
                  type="button"
                  id={`${id}-q${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${id}-a${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full cursor-pointer items-center justify-between text-left"
                >
                  <span className="type-m-bold max-w-faq-question text-pretty">{item.question}</span>
                  <span aria-hidden="true" className="flex size-faq-icon-box shrink-0 items-center justify-center rounded-full">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      className="size-faq-icon text-text-secondary"
                    >
                      <path d="M5 12h14" />
                      <path className={styles.bar} d="M12 5v14" />
                    </svg>
                  </span>
                </button>
              </h3>
              <div
                id={`${id}-a${i}`}
                role="region"
                aria-labelledby={`${id}-q${i}`}
                inert={!isOpen}
                className={`${styles.panel} grid`}
              >
                <div className="min-h-0 overflow-hidden">
                  <p className={`${styles.answer} type-s max-w-faq-answer pt-faq-answer-gap text-balance text-text-secondary`}>
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
