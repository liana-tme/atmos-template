/*
 * How it works (home, after About). No background of its own: it scrolls over the hero's sky.
 * Desktop: two halves — the left one stays empty (the sphere moves there), the content sits in the right one.
 * Tablet & phone: the content takes the full width.
 * Content, top to bottom: tag, title (Heading 3), subtitle (S, secondary) and the white button as one group, then the steps,
 * each separated by a thin line. A step: its icon (accent) and name (S, white) in the first third, its text
 * (S, muted) or chips across the other two thirds; on phones the name sits above the text.
 * After it: an empty scroll room (steps-space) in which only the sky changes.
 */
import { Fragment } from "react";
import { Button } from "@/components/Button/Button";
import { Chip } from "@/components/Chip/Chip";
import { Icon } from "@/components/Icon/Icon";
import { ScrollSpace } from "@/components/ScrollSteps/ScrollSteps";
import { Tag } from "@/components/Tag/Tag";
import type { HowItWorksContent } from "./content";

export function HowItWorks({ content }: { content: HowItWorksContent }) {
  return (
    <>
      <section
        id="how-it-works"
        aria-labelledby="how-it-works-title"
        className="relative z-1 flex justify-center px-section-x py-section-y"
      >
        <div className="grid w-full max-w-content gap-steps-columns lg:grid-cols-2">
          <div aria-hidden="true" className="hidden lg:block" />
          <div className="flex flex-col gap-steps-blocks">
            <div className="flex flex-col gap-steps-heading">
              <Tag>{content.tag}</Tag>
              <div className="flex flex-col gap-steps-text">
                <h2 id="how-it-works-title" className="type-h3 max-w-steps-title">
                  {content.title}
                </h2>
                <p className="type-s max-w-steps-subtitle text-balance text-text-secondary">{content.subtitle}</p>
              </div>
              <Button content={content.button} look="white" />
            </div>
            <ol className="flex flex-col gap-steps-list">
              {content.steps.map((step, i) => (
                <Fragment key={step.name}>
                  {i > 0 && <li aria-hidden="true" className="h-hairline bg-white-10" />}
                  <li className="flex flex-col gap-step-stack md:grid md:grid-cols-3 md:gap-step-columns">
                    <h3 className="type-s flex items-center gap-icon-gap self-start">
                      <Icon name={step.icon} className="size-icon text-accent" />
                      {step.name}
                    </h3>
                    {step.chips ? (
                      <ul className="flex max-w-step-chips flex-wrap gap-chips md:col-span-2 md:max-w-step-text">
                        {step.chips.map((chip) => (
                          <li key={chip}>
                            <Chip>{chip}</Chip>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="type-s max-w-step-text text-balance text-text-muted md:col-span-2">{step.text}</p>
                    )}
                  </li>
                </Fragment>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <ScrollSpace id="steps-space" />
    </>
  );
}
