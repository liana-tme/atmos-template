/*
 * Footer content (every page): everything the owner can change.
 * Layout, spacing, colours and motion live in Footer.tsx, Footer.module.css and tokens.css.
 */
export type FooterLink = {
  label: string;
  /** A page ("/", "/#faq", "/legal/privacy-policy") or a full address. */
  href: string;
  /** Open in a new tab (for other websites). */
  newTab?: boolean;
};

export type FooterContent = {
  contact: {
    title: string;
    /** One short line, about eight words. */
    text: string;
    /** The Contact Us link, usually "mailto:" and your e-mail. */
    link: FooterLink;
  };
  /** Link columns: three look best (phones show two side by side). */
  columns: { title: string; links: FooterLink[] }[];
  /** The big word across the footer: your brand name. */
  wordmark: string;
  copyright: string;
  /** "Created by <photo> <name>", the name links to the author. */
  credit: { prefix: string; name: string; href: string; photo: { src: string; alt: string } };
};

const socials = {
  instagram: "https://www.instagram.com",
  threads: "https://www.threads.com",
  linkedin: "https://www.linkedin.com",
  x: "https://x.com",
};

export const footerContent: FooterContent = {
  contact: {
    title: "Get in touch",
    text: "Reach out for access, questions, or partnerships.",
    // Placeholder: put your own e-mail address here.
    link: { label: "Contact Us", href: "mailto:contact@atmos.com" },
  },
  columns: [
    {
      title: "Explore",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/#about" },
        { label: "Features", href: "/#features" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
    {
      title: "Follow Us",
      links: [
        // Placeholders: put the links to your own profiles (or remove the ones you don't use).
        { label: "Instagram", href: socials.instagram, newTab: true },
        { label: "Threads", href: socials.threads, newTab: true },
        { label: "LinkedIn", href: socials.linkedin, newTab: true },
        { label: "X", href: socials.x, newTab: true },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/legal/privacy-policy" },
        { label: "Terms of Service", href: "/legal/terms-of-service" },
        { label: "404", href: "/404" },
      ],
    },
  ],
  wordmark: "Atmos",
  copyright: "© 2026 Atmos. All rights reserved.",
  credit: {
    prefix: "Created by",
    name: "Liana Tudakova",
    href: "https://lunaui.co",
    photo: { src: "/images/footer/liana-tudakova.jpg", alt: "Portrait of Liana Tudakova" },
  },
};
