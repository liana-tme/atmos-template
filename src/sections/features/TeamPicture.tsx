/*
 * TeamPicture: a team member's card (--spacing-team wide, --radius-window, page colour) — the title and a link,
 * a dashed profile row (photo, name, role, a "+" box in --color-accent-bg) and two detail rows with round
 * icon wells. Over it a small pop-up menu (page colour, thin outline, --shadow-menu) with the pointer on one
 * item (accent icon, white text). Fades out towards its bottom (--team-fade).
 * Live (on screen only): the pointer glides down the menu and back up, one item every --motion-menu-step
 * (--motion-cursor), and clicks each one (presses in, rays flash; --motion-click); the item lights up as it arrives.
 */
"use client";

import Image from "next/image";
import { useRef } from "react";
import { Icon } from "@/components/Icon/Icon";
import { useLive, useLoop } from "@/lib/live";
import type { FeaturesContent } from "./content";
import styles from "./Features.module.css";

/** The pointer walks down the menu and back up: 0, 1, 2, 1, 0, 1 … */
function walk(count: number) {
  return Array.from({ length: Math.max(2 * count - 2, 1) }, (_, i) => (i < count ? i : 2 * count - 2 - i));
}

export function TeamPicture({ content }: { content: FeaturesContent["team"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const live = useLive(ref);
  const step = useLoop(live, "--motion-menu-step", ref);
  const path = walk(content.menu.length);
  const active = path[(Math.max(path.indexOf(content.activeItem), 0) + step) % path.length];
  return (
    <div ref={ref} aria-hidden="true" className="relative w-full max-w-team">
      <div
        className={`flex flex-col gap-team-pad rounded-window bg-page px-team-pad pt-team-pad pb-overview-bottom ${styles.team}`}
      >
        <div className="flex items-center justify-between">
          <p className="type-xs-bold">{content.title}</p>
          <p className="type-xs text-text-muted">{content.link}</p>
        </div>

        <div className="flex items-center gap-feature-item rounded-ui-item border border-dashed border-white-12 p-overview-stat">
          <Image
            src={content.member.photo}
            alt=""
            width={80}
            height={80}
            className="size-team-avatar shrink-0 rounded-full object-cover"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-feature-item-text">
            <p className="type-xs-bold">{content.member.name}</p>
            <p className="type-xxs text-text-muted">{content.member.role}</p>
          </div>
          <span className="flex size-team-button shrink-0 items-center justify-center rounded-ui-item bg-accent-bg">
            <Icon name="plus" className="size-team-plus text-accent" />
          </span>
        </div>

        <div className="flex flex-col gap-team-rows">
          {content.details.map((d) => (
            <div key={d.label} className="flex items-center gap-feature-item">
              <span className="flex size-team-button shrink-0 items-center justify-center rounded-full border border-white-8">
                <Icon name={d.icon} className="size-menu-icon text-text-muted" />
              </span>
              <div className="flex min-w-0 flex-col gap-feature-item-text">
                <p className="type-xs">{d.label}</p>
                <p className="type-xxs text-text-muted">{d.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ul className="absolute top-menu-top right-menu-right flex w-menu flex-col gap-feature-item rounded-ui border border-white-6 bg-page p-feature-item shadow-menu">
        {content.menu.map((item, i) => (
          <li
            key={item.label}
            data-active={i === active || undefined}
            className={`type-xxs flex items-center gap-ui-m ${styles.menuItem} ${i === active ? "" : "text-text-muted"}`}
          >
            <Icon name={item.icon} className={`size-menu-icon ${styles.menuItem} ${i === active ? "text-accent" : ""}`} />
            {item.label}
          </li>
        ))}
        {/* The pointer, with the rays it flashes when it clicks */}
        <li
          className={`type-xxs pointer-events-none absolute h-cursor-box-h w-cursor-box-w text-accent ${styles.cursor}`}
          style={{ "--item": active } as React.CSSProperties}
        >
          <svg key={step} viewBox="-8 -8 24 29" fill="none" className={`size-full ${step > 0 ? styles.press : ""}`}>
            <path
              d="M1 1.5v15.2l4-3.8 2.9 6.6 2.6-1.1-2.9-6.5 5.6-.2z"
              fill="currentColor"
              stroke="var(--color-page)"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <path
              d="M1-1.5V-5M-1.5 1.5H-5M-.8-.3l-2.7-2.7"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              className={step > 0 ? styles.rays : "opacity-0"}
            />
          </svg>
        </li>
      </ul>
    </div>
  );
}
