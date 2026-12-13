/*
 * Legal pages: the shape of one page's text. Each page is its own file in ./pages/ and is listed in
 * ./pages/index.ts; its address is /legal/<slug>. Layout, spacing and colours live in Legal.tsx and tokens.css.
 */

/** A paragraph: plain text, or text followed by a link (an e-mail address, a page) and, optionally, more text. */
export type LegalParagraph = string | { text: string; link: { label: string; href: string }; after?: string };

/** One block of a section: a paragraph, or a list of short points (an array). */
export type LegalBlock = LegalParagraph | string[];

export type LegalSection = {
  /** The numbered section title ("1. Information we collect"). */
  title: string;
  /** Its paragraphs and lists, in order. */
  blocks: LegalBlock[];
};

export type LegalPage = {
  /** The page address: /legal/<slug>. */
  slug: string;
  /** The page title (also the browser tab title). */
  title: string;
  /** The version, in accent blue ("Version 2.8"). */
  version: string;
  /** The date beside it ("Mar 28, 2026"). */
  date: string;
  /** The lead paragraph under the line. */
  intro: string;
  sections: LegalSection[];
};
