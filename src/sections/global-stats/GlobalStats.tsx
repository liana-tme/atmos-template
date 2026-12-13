/*
 * Global Stats (home, after Capabilities). No background of its own: it scrolls over the hero's sky.
 * Centred heading (tag, title in Heading 2, subtitle — the same sizes as Demo's), then, --spacing-stats-content apart:
 *  - desktop & tablet: four equal columns --spacing-stats-gap apart — figures, the turning Globe across the middle
 *    two (its box keeps --aspect-globe), figures. Figures sit centred in their column, --spacing-stats-column apart;
 *  - phones: the left figures, then the globe, --spacing-stats-phone apart; the right figures are hidden;
 *  - under it, centred: the live dot with "Active regions" (S bold), then the live date and time (accent).
 * A figure is the value (Heading 5; Heading 6 on tablets and phones) over its label (S, muted), centred.
 */
import { Clock } from "@/components/Clock/Clock";
import { Globe } from "@/components/Globe/Globe";
import { PulseDot } from "@/components/PulseDot/PulseDot";
import { Tag } from "@/components/Tag/Tag";
import type { GlobalStatsContent, Stat } from "./content";

function Stats({ stats, className = "" }: { stats: Stat[]; className?: string }) {
  return (
    <ul className={`flex flex-col items-center justify-center gap-stats-column ${className}`}>
      {stats.map((s) => (
        <li key={s.label} className="flex w-full flex-col items-center gap-stat text-center">
          <p className="type-h6 w-full max-w-stat-text text-balance lg:type-h5">{s.value}</p>
          <p className="type-s w-full max-w-stat-text text-balance text-text-muted">{s.label}</p>
        </li>
      ))}
    </ul>
  );
}

export function GlobalStats({ content }: { content: GlobalStatsContent }) {
  return (
    <section
      id="global-stats"
      aria-labelledby="global-stats-title"
      className="relative z-1 flex justify-center px-section-x py-section-y"
    >
      <div className="flex w-full max-w-content flex-col items-center gap-stats-content">
        <div className="flex w-full max-w-demo-heading flex-col items-center gap-demo-heading-gap text-center">
          <Tag>{content.tag}</Tag>
          <h2 id="global-stats-title" className="type-h2 max-w-demo-title text-balance">
            {content.title}
          </h2>
          <p className="type-s max-w-demo-subtitle text-balance text-text-secondary">{content.subtitle}</p>
        </div>

        <div className="flex w-full flex-col items-center gap-stats-bottom">
          <div className="flex w-full flex-col gap-stats-phone md:grid md:grid-cols-4 md:gap-x-stats-gap">
            <Stats stats={content.left} />
            <div className="aspect-globe w-full md:col-span-2">
              <Globe markers={content.markers} label={content.globeLabel} />
            </div>
            <Stats stats={content.right} className="max-md:hidden" />
          </div>

          <div className="flex flex-col items-center gap-stats-bottom">
            <p className="type-s-bold flex items-center gap-stats-live">
              <PulseDot />
              {content.live}
            </p>
            <Clock className="type-clock-lg" />
          </div>
        </div>
      </div>
    </section>
  );
}
