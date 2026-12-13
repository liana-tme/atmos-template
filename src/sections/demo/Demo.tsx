/*
 * Demo (home, after How it works). No background of its own: it scrolls over the hero's sky (the sphere is gone
 * by now, the stars are at their largest).
 * Centred heading (tag, title in Heading 2, subtitle), then a large card (rounded --radius-card, thin
 * --color-white-6 outline, clipped) holding its own small sky (CardSky with the dark oval) — with the computer's menu bar
 * across the top and the app window picture (AppWindow) in the middle. Phones: the window keeps its width
 * and the card crops it at the right; one menu word and the battery are hidden.
 */
import { CardSky } from "@/components/CardSky/CardSky";
import { Icon } from "@/components/Icon/Icon";
import { Tag } from "@/components/Tag/Tag";
import { AppWindow } from "./AppWindow";
import type { DemoContent } from "./content";

export function Demo({ content }: { content: DemoContent }) {
  const { menuBar } = content;
  return (
    <section
      id="demo"
      aria-labelledby="demo-title"
      className="relative z-1 flex justify-center px-section-x py-section-y"
    >
      <div className="flex w-full max-w-content flex-col items-center gap-demo-gap">
        <div className="flex w-full max-w-demo-heading flex-col items-center gap-demo-heading-gap text-center">
          <Tag>{content.tag}</Tag>
          <h2 id="demo-title" className="type-h2 max-w-demo-title text-balance">
            {content.title}
          </h2>
          <p className="type-s max-w-demo-subtitle text-text-secondary">{content.subtitle}</p>
        </div>

        <div className="relative isolate flex w-full flex-col items-start gap-demo-gap overflow-hidden rounded-card px-demo-card-x pt-demo-card-top pb-demo-card-bottom inset-ring inset-ring-white-6 md:items-center">
          <CardSky shade />

          {/* The computer's menu bar */}
          <div aria-hidden="true" className="flex w-full items-center justify-between gap-ui-l">
            <p className="flex items-center gap-ui-xl">
              <span className="type-xxxs-bold">{menuBar.app}</span>
              {menuBar.menus.map((menu, i) => (
                <span
                  key={menu}
                  className={`type-xxxs text-text-secondary ${i === menuBar.menus.length - 1 ? "hidden md:inline" : ""}`}
                >
                  {menu}
                </span>
              ))}
            </p>
            <p className="flex items-center gap-ui-l">
              <Icon name="battery-low" className="hidden size-ui-icon md:block" />
              <Icon name="wifi" className="size-ui-icon" />
              <Icon name="search" className="size-ui-icon" />
              <span className="type-xxxs-bold whitespace-nowrap">{menuBar.time}</span>
            </p>
          </div>

          <AppWindow content={content.window} />
        </div>
      </div>
    </section>
  );
}
