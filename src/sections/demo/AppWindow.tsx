/*
 * AppWindow: a picture of the Atmos app built from text (sharp at any size), not a working interface:
 * nothing in it reacts to the pointer. Window --spacing-window wide, rounded --radius-window, on the page colour,
 * fading out towards its bottom (--window-fade).
 *  - Title bar (--spacing-window-bar tall, a --color-white-6 line under it): the three window dots.
 *  - Sidebar (--spacing-window-sidebar wide, a line on its right): the wordmark, the nav list, a line,
 *    the selected "Assistant" item; "Settings" at the bottom.
 *  - Chat: app name and version; the visitor's question (deep blue bubble, white text, right) and the answer (glass bubble with
 *    a data block of level bars) rise in each time they come on screen; the offer; the input with its note.
 * All text in XXXS / XXS; the icons are the template's line icons (Icon).
 */
import { Icon } from "@/components/Icon/Icon";
import { Reveal } from "@/components/Reveal/Reveal";
import type { DemoContent } from "./content";
import styles from "./Demo.module.css";

export function AppWindow({ content }: { content: DemoContent["window"] }) {
  return (
    <div
      aria-hidden="true"
      className={`relative z-1 w-window max-w-none shrink-0 md:w-full md:max-w-window overflow-hidden rounded-window bg-page ${styles.window}`}
    >
      <div className="flex h-window-bar items-center gap-window-dots border-b border-white-6 px-window-pad">
        <span className="size-window-dot rounded-full bg-error" />
        <span className="size-window-dot rounded-full bg-warning" />
        <span className="size-window-dot rounded-full bg-success" />
      </div>

      <div className="flex h-window-body">
        {/* Sidebar */}
        <div className="flex w-window-sidebar shrink-0 flex-col justify-between border-r border-white-6 p-window-pad">
          <div className="flex flex-col gap-ui-sidebar">
            <div className="flex flex-col gap-window-pad">
              <p className="type-logo-sm">{content.brand}</p>
              <ul className="flex flex-col gap-ui-m">
                {content.nav.map((item) => (
                  <li key={item.label} className="type-xxxs flex items-center gap-ui-m rounded-ui-item p-ui-m">
                    <Icon name={item.icon} className="size-ui-icon" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="h-hairline bg-white-6" />
            <p className="type-xxxs-bold flex items-center gap-ui-m rounded-ui-sm bg-white-4 p-ui-m">
              <Icon name="sparkle" className="size-ui-icon" />
              {content.assistant}
            </p>
          </div>
          <p className="type-xxxs flex items-center gap-ui-m p-ui-m text-text-muted">
            <Icon name="gear" className="size-ui-icon text-white" />
            {content.settings}
          </p>
        </div>

        {/* Chat */}
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-ui-blocks px-window-pad pt-window-pad pb-ui-xl">
          <div className="flex flex-col gap-ui-xs">
            <p className="type-xxs">{content.title}</p>
            <p className="type-xxxs text-text-muted">{content.version}</p>
          </div>

          <div className="flex flex-col gap-ui-xl">
            <Reveal className="flex justify-end">
              <p className="type-xxxs w-full max-w-ui-ask rounded-ui bg-accent-secondary p-ui-xl text-balance text-white">
                {content.question}
              </p>
            </Reveal>
            <Reveal step={1} className="flex flex-col items-start gap-ui-s">
              <div className="flex w-full max-w-ui-answer flex-col gap-ui-xl rounded-ui bg-white-4 p-ui-xl">
                <p className="type-xxxs">{content.answer.text}</p>
                <div className="h-hairline bg-white-4" />
                <div className="flex flex-col gap-ui-xl p-ui-data">
                  <p className="type-xxxs flex items-center gap-ui-s">
                    <Icon name="lightbulb" className="size-ui-icon-xs" />
                    {content.answer.dataTitle}
                  </p>
                  <ul className="flex flex-col gap-ui-xl">
                    {content.answer.levels.map((item) => (
                      <li key={item.label} className="flex flex-col gap-ui-l">
                        <span className="type-xxxs flex gap-ui-xl">
                          <span className="flex-1">{item.label}</span>
                          <span className="text-text-muted">{item.value}</span>
                        </span>
                        <span className="relative h-ui-level rounded-full bg-accent-20">
                          <span
                            className="absolute inset-y-0 left-0 rounded-full bg-accent"
                            style={{ width: `${Math.min(100, Math.max(0, item.level))}%` }}
                          />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="type-xxxs w-full max-w-ui-offer rounded-window bg-white-4 p-ui-xl text-balance text-text-secondary">
                {content.offer}
              </p>
            </Reveal>
          </div>

          <div className="flex flex-col items-center gap-ui-m">
            <div className="flex w-full flex-col gap-ui-m rounded-window border border-white-6 bg-white-4 px-ui-xl pt-ui-xl pb-ui-m">
              <p className="type-xxxs text-text-muted">{content.placeholder}</p>
              <div className="flex items-center justify-between text-text-muted">
                <span className="flex gap-window-dots">
                  <Icon name="paperclip" className="size-ui-icon-sm" />
                  <Icon name="database-backup" className="size-ui-icon-sm" />
                  <Icon name="sparkles" className="size-ui-icon-sm" />
                </span>
                <span className="flex size-ui-send items-center justify-center rounded-full bg-accent-24">
                  <Icon name="arrow-up" className="size-ui-icon-sm" />
                </span>
              </div>
            </div>
            <p className="type-micro max-w-ui-note text-center text-text-muted">{content.note}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
