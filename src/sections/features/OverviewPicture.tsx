"use client";

/*
 * OverviewPicture: a small app window (--spacing-overview wide at most, --radius-window, page colour) with the
 * three window dots, a title (XS) and line (XXS, muted), then two figure cards of two figures each
 * (thin --color-white-8 outline, --radius-ui-item; a line between the figures) and a striped strip.
 * Figures: value (XS bold) with a small mark — rising (red), rising slowly (yellow), done (green) — or a green
 * grade, and a label (XXXS, muted). Fades out towards its bottom (--overview-fade).
 * Live (on screen only): figures with `readings` roll up to their next reading in turn (--motion-figures,
 * --motion-roll); the stripes slide sideways (--motion-hatch).
 */
import { Fragment, useRef } from "react";
import { Icon } from "@/components/Icon/Icon";
import { useLive, useLoop } from "@/lib/live";
import type { FeaturesContent, OverviewStat } from "./content";
import styles from "./Features.module.css";

const trends = {
  up: { icon: "arrow-up", color: "text-error" },
  "up-right": { icon: "arrow-up-right", color: "text-warning" },
  done: { icon: "check", color: "text-success" },
} as const;

/** Which reading a figure shows at loop step `step`: changing figures take turns (`turn` = their order). */
function reading(stat: OverviewStat, step: number, turn: number, turns: number) {
  if (turn < 0) return { text: stat.value, changed: false };
  const all = [stat.value, ...(stat.readings ?? [])];
  const own = Math.floor((step + turns - 1 - turn) / turns);
  return { text: all[own % all.length], changed: own > 0 };
}

function Stat({ stat, step, turn, turns }: { stat: OverviewStat; step: number; turn: number; turns: number }) {
  const trend = stat.trend && trends[stat.trend];
  const now = reading(stat, step, turn, turns);
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-feature-item-text">
      <p className="type-xs-bold flex items-center justify-between gap-ui-m whitespace-nowrap">
        <span className="inline-flex overflow-hidden">
          <span key={now.text + now.changed} className={now.changed ? styles.roll : ""}>
            {now.text}
          </span>
        </span>
        {stat.grade ? (
          <span className="type-xxxs-bold text-success">{stat.grade}</span>
        ) : (
          trend && <Icon name={trend.icon} className={`size-menu-icon ${trend.color}`} />
        )}
      </p>
      <p className="type-xxxs text-text-muted">{stat.label}</p>
    </div>
  );
}

export function OverviewPicture({ content }: { content: FeaturesContent["overview"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const live = useLive(ref);
  const step = useLoop(live, "--motion-figures", ref);
  const changing = content.stats.filter((s) => s.readings?.length);
  const rows = [content.stats.slice(0, 2), content.stats.slice(2, 4)];
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-live={live || undefined}
      className={`w-full max-w-overview overflow-hidden rounded-window bg-page ${styles.overview}`}
    >
      <div className="flex h-window-bar items-center gap-window-dots border-b border-white-6 px-window-pad">
        <span className="size-window-dot rounded-full bg-error" />
        <span className="size-window-dot rounded-full bg-warning" />
        <span className="size-window-dot rounded-full bg-success" />
      </div>
      <div className="flex flex-col gap-overview-groups px-overview-x pt-overview-x pb-overview-bottom">
        <div className="flex flex-col gap-feature-item-text">
          <p className="type-xs">{content.title}</p>
          <p className="type-xxs text-text-muted">{content.subtitle}</p>
        </div>
        <div className="flex flex-col gap-overview-cards">
          {rows.map((row, r) => (
            <div key={r} className="flex gap-overview-stats rounded-ui-item p-overview-stat inset-ring inset-ring-white-8">
              {row.map((stat, i) => (
                <Fragment key={stat.label}>
                  {i > 0 && <span className="w-hairline self-stretch bg-white-8" />}
                  <Stat stat={stat} step={step} turn={changing.indexOf(stat)} turns={Math.max(changing.length, 1)} />
                </Fragment>
              ))}
            </div>
          ))}
          <div className={`h-overview-strip rounded-ui-item border border-white-5 ${styles.hatch}`} />
        </div>
      </div>
    </div>
  );
}
