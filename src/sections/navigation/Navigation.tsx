"use client";

/*
 * Navigation (on every page): a bar fixed over the top of the page, clear, with the backdrop softly blurred.
 * - Left, on the home page: the live dot and the status line (XS, secondary colour), under it the visitor's date
 *   and time (Inter Medium 14, accent colour); phones show the time only. On every other page: the "Atmos"
 *   wordmark (Medium logo style), leading home. Right: the glass button.
 * - On load the bar slides down into place (--motion-nav-in).
 * - Scrolling down hides it (it rises and fades out); scrolling up brings it back (--motion-nav-hide).
 *   At the top of the page it always shows.
 */
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button/Button";
import { Clock } from "@/components/Clock/Clock";
import { PulseDot } from "@/components/PulseDot/PulseDot";
import type { NavigationContent } from "./content";
import styles from "./Navigation.module.css";

export function Navigation({ content }: { content: NavigationContent }) {
  const [hidden, setHidden] = useState(false);
  const home = usePathname() === "/";
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      if (y <= (bar.current?.offsetHeight ?? 0)) setHidden(false);
      else if (y > lastY) setHidden(true);
      else if (y < lastY) setHidden(false);
      lastY = y;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      ref={bar}
      style={{ viewTransitionName: "site-nav" }}
      className={`${styles.bar} ${hidden ? styles.hidden : ""} fixed inset-x-0 top-0 z-10 px-section-x py-nav-y`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-content items-center gap-nav-gap"
      >
        {home ? (
          <div className="flex flex-1 flex-col gap-nav-lines">
            <p className="type-xs flex items-center gap-nav-lines text-text-secondary">
              <PulseDot />
              {content.status}
            </p>
            {content.showClock && (
              <>
                <Clock className="type-clock hidden md:inline" />
                <Clock withDate={false} className="type-clock md:hidden" />
              </>
            )}
          </div>
        ) : (
          <div className="flex flex-1">
            <a href={content.logo.href} className="type-logo">
              {content.logo.name}
            </a>
          </div>
        )}
        <Button content={content.button} />
      </nav>
    </header>
  );
}
