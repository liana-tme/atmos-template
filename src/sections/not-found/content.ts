/*
 * 404 page content: everything the owner can change.
 * Layout, spacing, colours and motion live in NotFound.tsx and tokens.css.
 */
import type { ButtonContent } from "@/components/Button/Button";
import type { SpherePageText } from "@/components/SpherePage/SpherePage";

export type NotFoundContent = SpherePageText & {
  /** The white button under the line. */
  button: ButtonContent;
};

export const notFoundContent: NotFoundContent = {
  tag: "404",
  title: "Page Not Found",
  text: "The page you’re looking for doesn’t exist or may have been moved.",
  button: { label: "Go back home", href: "/" },
};
