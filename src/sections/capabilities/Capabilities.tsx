/*
 * Capabilities (home, after Features). No background of its own: it scrolls over the hero's sky.
 * Centred heading (tag, title in Heading 2, subtitle — the same sizes as Demo's), then, --spacing-caps-content apart:
 *  - a large card (rounded --radius-card, thin --color-white-4 outline, clipped, padding --spacing-caps-card) with its
 *    own small sky (CardSky with the dark oval) and the app picture (AppPicture) with its word wall;
 *  - a band (rounded --radius-card, thin --color-white-8 outline, padding --spacing-caps-band) of capabilities:
 *    an accent icon, the name (S bold) and a line (XS, secondary), centred. Desktop: four in a row; tablet: the
 *    first three in a row; phone: all stacked.
 */
import { CardSky } from "@/components/CardSky/CardSky";
import { Icon } from "@/components/Icon/Icon";
import { Tag } from "@/components/Tag/Tag";
import { AppPicture } from "./AppPicture";
import type { CapabilitiesContent } from "./content";

export function Capabilities({ content }: { content: CapabilitiesContent }) {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="relative z-1 flex justify-center px-section-x py-section-y"
    >
      <div className="flex w-full max-w-content flex-col items-center gap-demo-gap">
        <div className="flex w-full max-w-demo-heading flex-col items-center gap-demo-heading-gap text-center">
          <Tag>{content.tag}</Tag>
          <h2 id="capabilities-title" className="type-h2 max-w-demo-title text-balance">
            {content.title}
          </h2>
          <p className="type-s max-w-demo-subtitle text-balance text-text-secondary">{content.subtitle}</p>
        </div>

        <div className="flex w-full flex-col gap-caps-content">
          <div className="relative isolate flex w-full justify-start overflow-hidden rounded-card p-caps-card inset-ring inset-ring-white-4 md:justify-center">
            <CardSky shade />
            <AppPicture content={content.app} />
          </div>

          <ul className="flex flex-col items-center gap-caps-band-gap rounded-card p-caps-band inset-ring inset-ring-white-8 md:grid md:grid-cols-3 md:items-start lg:grid-cols-4">
            {content.items.map((item, i) => (
              <li
                key={item.name}
                className={`flex w-full max-w-caps-item flex-col items-center gap-caps-item-gap text-center ${i >= 3 ? "md:max-lg:hidden" : ""}`}
              >
                <Icon name={item.icon} className="size-caps-item-icon text-accent" />
                <div className="flex flex-col items-center gap-caps-item-text">
                  <h3 className="type-s-bold max-w-caps-item-line text-balance">{item.name}</h3>
                  <p className="type-xs max-w-caps-item-line text-balance text-text-secondary">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
