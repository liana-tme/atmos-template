/*
 * OverviewWindow: a picture of the Atmos app's overview, built from text and one small drawing (sharp at any size),
 * not a working interface. --spacing-window wide (phones keep the width and the card crops it), --spacing-cta-window-h
 * tall, rounded --radius-window, on the page colour, fading out towards its bottom (--cta-fade).
 *  - Title bar with the three window dots; the sidebar as in the Demo picture, with the first item selected.
 *  - Main area: title (XXS) and line (XXXS, secondary), two figure cards (thin --color-white-6 outline,
 *    --radius-ui-item, a line between the two figures), then the chart card (--radius-ui): its heading, the
 *    1D / 1M / 1Y buttons, the scale, two smooth lines (a faint one behind, the accent one in front with its
 *    blue area) and the months.
 */
import { Fragment } from "react";
import { Icon } from "@/components/Icon/Icon";
import type { CtaContent, CtaStat } from "./content";
import styles from "./Cta.module.css";

const trends = {
  up: { icon: "arrow-up", color: "text-error" },
  "up-right": { icon: "arrow-up-right", color: "text-warning" },
  done: { icon: "check", color: "text-success" },
} as const;

/* The two lines, drawn on a 439 × 153 field (their areas run below it and are cut off). */
const BACK_AREA =
  "M62.6 67.8C37.8 69.2 1.3 50.3 1.3 50.3V179.7H439.3V63.6C410.2 57.9 401.5 45.7 376.3 47.7C346.7 50.1 347 82.5 317.5 85.2C281.8 88.5 272.5 44.4 238 51.9C218.2 56.2 218.7 73.6 198.6 77.4C162.9 84.1 163.4 32.7 126.4 33.7C95.3 34.5 93.6 65.9 62.6 67.8Z";
const BACK_LINE =
  "M0.9 50.2C0.9 50.2 37.8 69.4 62.7 68C93.8 66.1 95.5 34.5 126.6 33.7C163.6 32.7 163.1 84.4 198.9 77.6C219 73.8 218.5 56.4 238.4 52C272.8 44.4 282.2 88.8 318 85.5C347.5 82.7 347.2 50.2 376.7 47.8C402.1 45.8 410.7 58 439.9 63.8";
const FRONT_AREA =
  "M82.8 74.9C47.8 73.1 0.5 100.5 0.5 100.5V178.3H439.5V74.9C439.5 74.9 405.7 91 382.7 88.2C346 83.9 366.8 38.6 331.1 30.9C305.3 25.3 288.5 47.6 263.4 40.6C238.1 33.5 251.4 0.3 222.7 0.3C184.7 0.3 213.1 101.4 151.7 100.5C121.4 100.1 113.1 76.4 82.8 74.9Z";
const FRONT_LINE =
  "M1.5 100.2C1.5 100.2 48.9 73.2 83.9 74.9C114.2 76.4 122.5 99.8 152.8 100.2C214.2 101.1 185.8 1.3 223.9 1.3C252.6 1.3 239.3 34.1 264.6 41.1C289.7 48 306.5 26 332.4 31.5C368.1 39.1 347.3 83.8 384 88.1C407.1 90.8 439.5 75.8 439.5 75.8";

function Stat({ stat }: { stat: CtaStat }) {
  const trend = stat.trend && trends[stat.trend];
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-ui-data">
      <p className="type-xxs flex items-center justify-between gap-ui-xl whitespace-nowrap">
        {stat.value}
        {stat.grade ? (
          <span className="type-xxxs-bold text-success">{stat.grade}</span>
        ) : (
          trend && <Icon name={trend.icon} className={`size-ui-icon-sm ${trend.color}`} />
        )}
      </p>
      <p className="type-xxxs text-text-secondary">{stat.label}</p>
    </div>
  );
}

export function OverviewWindow({ content }: { content: CtaContent["window"] }) {
  const { chart } = content;
  const cards = [content.stats.slice(0, 2), content.stats.slice(2, 4)];
  return (
    <div
      aria-hidden="true"
      className={`relative z-1 flex h-cta-window-h w-window max-w-none shrink-0 flex-col overflow-hidden rounded-window bg-page md:w-full md:max-w-window ${styles.window}`}
    >
      <div className="flex h-window-bar shrink-0 items-center gap-window-dots px-window-pad">
        <span className="size-window-dot rounded-full bg-error" />
        <span className="size-window-dot rounded-full bg-warning" />
        <span className="size-window-dot rounded-full bg-success" />
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Sidebar */}
        <div className="flex w-window-sidebar shrink-0 flex-col justify-between p-window-pad">
          <div className="flex flex-col gap-ui-sidebar">
            <div className="flex flex-col gap-window-pad">
              <p className="type-logo-sm">{content.brand}</p>
              <ul className="flex flex-col gap-ui-m">
                {content.nav.map((item, i) => (
                  <li
                    key={item.label}
                    className={`type-xxxs flex items-center gap-ui-m rounded-ui-item p-ui-m ${i === 0 ? "bg-white-4" : ""}`}
                  >
                    <Icon name={item.icon} className="size-ui-icon" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="h-hairline bg-white-6" />
            <p className="type-xxxs-bold flex items-center gap-ui-m p-ui-m">
              <Icon name="sparkle" className="size-ui-icon" />
              {content.assistant}
            </p>
          </div>
          <p className="type-xxxs flex items-center gap-ui-m p-ui-m text-text-muted">
            <Icon name="gear" className="size-ui-icon text-white" />
            {content.settings}
          </p>
        </div>

        {/* Main area */}
        <div className="flex min-w-0 flex-1 flex-col gap-cta-main px-window-pad pt-window-pad pb-cta-main">
          <div className="flex flex-col gap-ui-s">
            <p className="type-xxs">{content.title}</p>
            <p className="type-xxxs text-text-secondary">{content.subtitle}</p>
          </div>

          <div className="flex flex-col gap-cta-cards">
            <div className="flex gap-cta-cards">
              {cards.map((row, r) => (
                <div key={r} className="flex flex-1 gap-overview-stats rounded-ui-item p-overview-stat inset-ring inset-ring-white-6">
                  {row.map((stat, i) => (
                    <Fragment key={stat.label}>
                      {i > 0 && <span className="w-hairline self-stretch bg-white-6" />}
                      <Stat stat={stat} />
                    </Fragment>
                  ))}
                </div>
              ))}
            </div>

            {/* Chart card */}
            <div className="flex h-cta-chart-h flex-col justify-between gap-cta-chart-gap rounded-ui p-window-pad inset-ring inset-ring-white-6">
              <div className="flex items-center gap-ui-l">
                <div className="flex min-w-0 flex-1 flex-col gap-ui-data">
                  <p className="type-xxs">{chart.title}</p>
                  <p className="type-xxxs text-text-muted">{chart.subtitle}</p>
                </div>
                <div className="flex gap-ui-s">
                  {chart.ranges.map((range) => (
                    <span
                      key={range}
                      className="type-xxxs rounded-ui-sm bg-white-4 px-cta-range-x py-ui-s text-text-muted inset-ring inset-ring-white-6"
                    >
                      {range}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex h-cta-plot-h flex-col gap-ui-m">
                <div className="flex min-h-0 flex-1 gap-ui-m">
                  <div className="flex w-cta-axis shrink-0 flex-col justify-around">
                    {chart.scale.map((step) => (
                      <span key={step} className="type-xxxs text-text-muted">
                        {step}
                      </span>
                    ))}
                  </div>
                  <svg viewBox="0 0 439 153" preserveAspectRatio="none" fill="none" className="h-full min-w-0 flex-1">
                    <defs>
                      <linearGradient id="cta-back-area" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" className={styles.stopAccent} />
                        <stop offset="1" className={styles.stopClear} />
                      </linearGradient>
                      <linearGradient id="cta-front-area" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" className={styles.stopChart} />
                        <stop offset="1" className={styles.stopClear} />
                      </linearGradient>
                    </defs>
                    <path d={BACK_AREA} className={styles.backArea} />
                    <path d={BACK_LINE} strokeWidth={2} strokeLinecap="round" className={styles.backLine} />
                    <path d={FRONT_AREA} fill="url(#cta-front-area)" />
                    <path d={FRONT_LINE} strokeWidth={2} strokeLinecap="round" className={styles.frontLine} />
                  </svg>
                </div>
                <div className="flex justify-center gap-cta-months">
                  {chart.months.map((month) => (
                    <span key={month} className="type-xxxs text-text-muted">
                      {month}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
