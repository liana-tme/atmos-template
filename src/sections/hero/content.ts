/*
 * Hero content: everything the owner can change.
 * Layout, colours, the sphere, the stars and all motion live in Hero.tsx, Hero.module.css and tokens.css.
 */
export type HeroContent = {
  /** The line above the wordmark: the page's main heading (h1) for search engines. */
  title: string;
  /** The big word across the bottom (your brand name). It always fills the width, whatever its length. */
  wordmark: string;
};

export const heroContent: HeroContent = {
  title: "Unified system for global environment",
  wordmark: "Atmos",
};
