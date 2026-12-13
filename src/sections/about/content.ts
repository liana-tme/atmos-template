/*
 * About content: everything the owner can change.
 * Layout, type and the word-by-word reveal live in About.tsx and tokens.css.
 */
export type AboutContent = {
  /** The statement that turns white word by word as the page scrolls. Two or three sentences. */
  text: string;
};

export const aboutContent: AboutContent = {
  text: "Atmos is a unified system for global infrastructure. We connect climate, emissions, energy, and regional data into one evolving layer that reflects how systems behave in real time.",
};
