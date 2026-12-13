/*
 * Navigation content: everything the owner can change.
 * Layout, spacing, colours and motion live in Navigation.tsx and tokens.css.
 */
import type { ButtonContent } from "@/components/Button/Button";

export type NavigationContent = {
  /** The wordmark on the left of every page but home, and where it leads. */
  logo: { name: string; href: string };
  /** Home page: the status line beside the live dot (left). */
  status: string;
  /** Show the visitor's date and time under the status (phones show the time only). */
  showClock: boolean;
  /** The button on the right. */
  button: ButtonContent;
};

export const navigationContent: NavigationContent = {
  logo: { name: "Atmos", href: "/" },
  status: "System active",
  showClock: true,
  button: { label: "Join waitlist", href: "/waitlist" },
};
