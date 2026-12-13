/*
 * Features (home, after Demo). No background of its own: it scrolls over the hero's sky.
 * Three blocks, --spacing-features-blocks apart. Each: a text column and a card (rounded --radius-card, thin
 * --color-white-6 outline, clipped) with its own small sky (CardSky with film grain) and an app picture.
 *  - Text column: tag, title (Heading 3), subtitle (S, secondary), then three items — an icon box
 *    (thin --color-white-8 outline, frosted, accent icon), name (S, white) and a line (XS, secondary).
 *  - Desktop: text and card side by side; the second block puts its card first. The text column is as tall as
 *    the card, the heading at its top and the items at its bottom.
 *  - Tablet & phone: text above the card. The card is --spacing-feature-card tall; on phones as tall as its picture.
 * The pictures are drawings built from text, not working interfaces.
 */
import { CardSky } from "@/components/CardSky/CardSky";
import { Icon } from "@/components/Icon/Icon";
import { Tag } from "@/components/Tag/Tag";
import { AlertsPicture } from "./AlertsPicture";
import type { Feature, FeaturesContent } from "./content";
import { OverviewPicture } from "./OverviewPicture";
import { TeamPicture } from "./TeamPicture";

function FeatureText({ feature, id }: { feature: Feature; id: string }) {
  return (
    <div className="flex flex-col gap-feature-text lg:flex-1 pb-feature-text-bottom lg:justify-between">
      <div className="flex flex-col gap-feature-heading">
        <Tag>{feature.tag}</Tag>
        <h3 id={id} className="type-h3 max-w-feature-title text-balance">
          {feature.title}
        </h3>
        <p className="type-s max-w-feature-subtitle text-balance text-text-secondary">{feature.subtitle}</p>
      </div>
      <ul className="flex flex-col gap-feature-items">
        {feature.items.map((item) => (
          <li key={item.name} className="flex items-center gap-feature-item">
            <span className="flex h-feature-icon-h w-feature-icon-w shrink-0 items-center justify-center rounded-ui border border-white-8 backdrop-blur-feature-icon">
              <Icon name={item.icon} className="size-feature-icon text-accent" />
            </span>
            <span className="flex flex-col gap-feature-item-text">
              <span className="type-s max-w-feature-subtitle">{item.name}</span>
              <span className="type-xs max-w-feature-subtitle text-balance text-text-secondary">{item.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Features({ content }: { content: FeaturesContent }) {
  const pictures = [
    { node: <OverviewPicture content={content.overview} />, align: "items-center py-feature-card-pad" },
    { node: <TeamPicture content={content.team} />, align: "items-center py-feature-card-pad md:pb-0" },
    { node: <AlertsPicture content={content.alerts} />, align: "items-end pt-feature-card-pad" },
  ];
  return (
    <section
      id="features"
      aria-label={content.features.map((f) => f.tag).join(", ")}
      className="relative z-1 flex justify-center px-section-x py-section-y"
    >
      <div className="flex w-full max-w-content flex-col gap-features-blocks">
        {content.features.map((feature, i) => {
          const id = `feature-${i + 1}-title`;
          return (
            <article
              key={feature.tag}
              aria-labelledby={id}
              className="flex flex-col gap-feature-gap lg:flex-row"
            >
              <FeatureText feature={feature} id={id} />
              <div
                className={`relative isolate flex justify-center overflow-hidden rounded-card px-feature-card-pad inset-ring inset-ring-white-6 md:h-feature-card lg:aspect-feature-card lg:h-auto lg:flex-1 ${pictures[i].align} ${i === 1 ? "lg:order-first" : ""}`}
              >
                <CardSky grain />
                {pictures[i].node}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
