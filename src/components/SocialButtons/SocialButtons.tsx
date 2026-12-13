/*
 * SocialButtons: a row of square buttons (`social`, radius `social`, `social-gap` apart), each a white line icon
 * (`social-icon`, 1.5 lines) inside a thin white-12 outline, linking to a social profile in a new tab.
 * Hover: the button fills white and its icon turns black (--motion-social, --ease-soft).
 * Icons: threads, instagram, linkedin, x.
 */
import styles from "./SocialButtons.module.css";

const icons = {
  threads: (
    <path d="M18.75 7.28C17.8 4.81 15.8 3 12 3 6 3 4.5 7.5 4.5 12s1.5 9 7.5 9c4.5 0 6.75-3 6.75-5.25 0-6-9.75-6-9.75-1.5 0 3.75 6.75 3.75 6.75-2.25 0-5.25-5.25-5.25-6.75-3" />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4.5" />
      <circle cx="12" cy="12" r="3.75" />
      <circle cx="16.875" cy="7.125" r="1.125" fill="currentColor" stroke="none" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="0.75" />
      <path d="M11.25 10.5v6M8.25 10.5v6M11.25 13.125a2.625 2.625 0 0 1 5.25 0V16.5" />
      <circle cx="8.25" cy="7.875" r="1.125" fill="currentColor" stroke="none" />
    </>
  ),
  x: (
    <>
      <path d="M4.5 3.75h4.5L19.5 20.25H15Z" />
      <path d="M10.676 13.456 4.5 20.25M19.5 3.75l-6.176 6.794" />
    </>
  ),
};

export type SocialLink = {
  /** Read aloud by screen readers ("Instagram"). */
  label: string;
  href: string;
  icon: keyof typeof icons;
};

export function SocialButtons({ links }: { links: SocialLink[] }) {
  return (
    <ul className="flex items-center justify-center gap-social-gap">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener"
            aria-label={link.label}
            className={`${styles.button} flex size-social items-center justify-center rounded-social text-white`}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-social-icon"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {icons[link.icon]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
