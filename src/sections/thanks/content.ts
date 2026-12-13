/*
 * Thanks page content: everything the owner can change.
 * Layout, spacing, colours and motion live in Thanks.tsx and tokens.css.
 */
import type { SocialLink } from "@/components/SocialButtons/SocialButtons";
import type { SpherePageText } from "@/components/SpherePage/SpherePage";

export type ThanksContent = SpherePageText & {
  /** The social buttons under the line, left to right (icons: threads, instagram, linkedin, x). */
  social: SocialLink[];
};

// Placeholders: put the links to your own profiles (or remove the ones you don't use).
const links = {
  threads: "https://www.threads.com",
  instagram: "https://www.instagram.com",
  linkedin: "https://www.linkedin.com",
};

export const thanksContent: ThanksContent = {
  tag: "You're in",
  title: "Thanks for joining Atmos",
  text: "We’ll notify you as soon as Atmos launches. Follow for updates.",
  social: [
    { label: "Threads", href: links.threads, icon: "threads" },
    { label: "Instagram", href: links.instagram, icon: "instagram" },
    { label: "LinkedIn", href: links.linkedin, icon: "linkedin" },
  ],
};
