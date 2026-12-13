/*
 * PulseDot: a small accent-coloured dot with a soft ring that grows and brightens, fades, and shrinks back,
 * round and round (--motion-pulse). Used for "System active".
 */
import styles from "./PulseDot.module.css";

export function PulseDot() {
  return (
    <span aria-hidden="true" className="relative flex h-pulse-h w-pulse-w shrink-0 items-center justify-center">
      <span className={`${styles.ring} absolute rounded-full bg-accent`} />
      <span className="size-pulse-dot rounded-full bg-accent" />
    </span>
  );
}
