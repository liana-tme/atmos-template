"use client";

/*
 * Button: a round pill link with its label in XS Bold.
 * - "glass" (main look): see-through white (--color-white-4) over a blurred backdrop, thin light outline,
 *   white label. Hover: the outline brightens, a soft blue glow comes up, a starry picture fades in behind
 *   the label and drifts after the pointer, and the label rolls up and away (blurring) as the same label
 *   rises in from below. All on one spring (--motion-button, --ease-spring-button).
 * - "white": a solid white pill with a black label and wider sides; same label roll and starry picture on hover.
 * Empty href = a placeholder that goes nowhere yet.
 * `submit`: the same button sending a form (no href); `error` paints it red with a white label (form failed).
 */
import { useRef, type PointerEvent, type ReactNode } from "react";
import styles from "./Button.module.css";

export type ButtonContent = {
  label: string;
  /** Where the button goes: "/waitlist", "/#faq", or a full address. */
  href: string;
  /** Open in a new tab (for other websites). */
  newTab?: boolean;
};

export function Button({
  content,
  look = "glass",
  className = "",
  submit = false,
  disabled = false,
  error = false,
  labelType = "type-xs-bold",
  children,
}: {
  content: ButtonContent;
  look?: "glass" | "white";
  className?: string;
  /** Send the form it sits in instead of going to a page. */
  submit?: boolean;
  disabled?: boolean;
  /** The form failed: red, white label. */
  error?: boolean;
  /** The label's text style (XS Bold unless set). */
  labelType?: string;
  /** Extra layers over the label (a loading spinner). */
  children?: ReactNode;
}) {
  const stars = useRef<HTMLSpanElement>(null);
  const goal = useRef({ x: 0, y: 0 });
  const now = useRef({ x: 0, y: 0 });
  const frame = useRef(0);

  // The starry picture eases after the pointer (centred on it), and back to the middle when it leaves.
  const follow = () => {
    frame.current = 0;
    const el = stars.current;
    if (!el) return;
    const share = Number.parseFloat(getComputedStyle(el).getPropertyValue("--motion-button-follow")) || 0.12;
    now.current.x += (goal.current.x - now.current.x) * share;
    now.current.y += (goal.current.y - now.current.y) * share;
    el.style.translate = `${now.current.x}px ${now.current.y}px`;
    if (Math.abs(goal.current.x - now.current.x) > 0.2 || Math.abs(goal.current.y - now.current.y) > 0.2) {
      frame.current = requestAnimationFrame(follow);
    }
  };
  const aim = (x: number, y: number) => {
    goal.current = { x, y };
    if (!frame.current) frame.current = requestAnimationFrame(follow);
  };
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    aim(e.clientX - box.left - box.width / 2, e.clientY - box.top - box.height / 2);
  };

  const label = (
    <span className={`${styles.roll} ${labelType}`}>
      <span className={styles.label}>{content.label}</span>
      <span className={styles.copy} aria-hidden="true">
        {content.label}
      </span>
    </span>
  );

  const classes = `${styles.button} ${styles[look]} ${error ? styles.error : ""} relative isolate inline-flex w-fit items-center justify-center overflow-hidden rounded-full py-button-y ${look === "white" ? "px-button-x-white" : "px-button-x"} ${className}`;
  const inside = (
    <>
      <span ref={stars} className={styles.stars} aria-hidden="true" />
      {label}
      {children}
    </>
  );

  if (submit) {
    return (
      <button
        type="submit"
        disabled={disabled}
        aria-live="polite"
        onPointerMove={onMove}
        onPointerLeave={() => aim(0, 0)}
        className={`${classes} cursor-pointer select-none`}
      >
        {inside}
      </button>
    );
  }

  return (
    <a
      href={content.href || undefined}
      target={content.newTab ? "_blank" : undefined}
      rel={content.newTab ? "noopener noreferrer" : undefined}
      onPointerMove={onMove}
      onPointerLeave={() => aim(0, 0)}
      className={classes}
    >
      {inside}
    </a>
  );
}
