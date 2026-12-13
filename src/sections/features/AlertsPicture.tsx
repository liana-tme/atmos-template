"use client";

/*
 * AlertsPicture: "24/7 Monitoring" (S muted over Heading 2) with the top of a phone rising over it
 * (page colour, thin --color-white-6 frame on three sides, top corners --radius-phone). In the phone: an alert
 * (--color-white-4, --radius-notice: icon, title, a cross; the text in XS secondary with a part in accent),
 * then a timeline of thin ticks, tallest and accent in the middle, over a live clock (accent).
 * Fades out towards its bottom (--alerts-fade).
 * Live (on screen only): the alert slides in from above, stays and slides away, once every --motion-notice;
 * a wave runs across the ticks (--motion-ticks, --motion-tick-step, --tick-rise), lighting each one up.
 */
import { useRef } from "react";
import { Clock } from "@/components/Clock/Clock";
import { Icon } from "@/components/Icon/Icon";
import { useLive } from "@/lib/live";
import type { FeaturesContent } from "./content";
import styles from "./Features.module.css";

const ticks = ["h-tick-1", "h-tick-2", "h-tick-3", "h-tick-4", "h-tick-5", "h-tick-6", "h-tick-5", "h-tick-4", "h-tick-3", "h-tick-2", "h-tick-1"];

export function AlertsPicture({ content }: { content: FeaturesContent["alerts"] }) {
  const { notice } = content;
  const ref = useRef<HTMLDivElement>(null);
  const live = useLive(ref);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-live={live || undefined}
      className={`relative h-alerts-h w-full max-w-alerts ${styles.alerts}`}
    >
      <div className="absolute inset-x-0 top-alerts-title-top text-center">
        <p className="type-s text-text-muted">{content.eyebrow}</p>
        <p className="type-h2">{content.title}</p>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex h-phone-h flex-col justify-between rounded-t-phone border-x-phone-edge border-t-phone-edge border-white-6 bg-page p-phone-pad">
        <div className={`flex flex-col gap-ui-m rounded-notice bg-white-4 px-notice-x py-notice-y ${styles.notice}`}>
          <div className="flex items-center gap-feature-item-text">
            <Icon name="circle-alert" className="size-notice-icon text-accent" />
            <p className="type-xs flex-1">{notice.title}</p>
            <Icon name="close" className="size-notice-icon text-text-muted" />
          </div>
          <p className="type-xs max-w-notice-text text-text-secondary">
            {notice.before}
            <span className="text-accent">{notice.highlight}</span>
            {notice.after}
          </p>
        </div>
        <div className="flex flex-col items-center gap-ticks">
          <div className="flex items-end gap-ticks">
            {ticks.map((h, i) => (
              <span
                key={i}
                className={`w-tick rounded-full ${h} ${styles.tick} ${i === 5 ? `bg-accent ${styles.tickMain}` : "bg-text-placeholder"}`}
                style={{ "--i": i } as React.CSSProperties}
              />
            ))}
          </div>
          <Clock withDate={false} className="type-s-bold text-accent tabular-nums" />
        </div>
      </div>
    </div>
  );
}
