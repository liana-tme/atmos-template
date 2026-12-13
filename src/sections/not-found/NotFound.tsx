/*
 * NotFound (the 404 page, for any address that doesn't exist): the SpherePage frame (tag, title up to
 * --spacing-not-found-title, line, sphere of --spacing-not-found-sphere, and sky) with the white Button in the
 * heading, --spacing-sphere-page-heading under the line.
 */
import { Button } from "@/components/Button/Button";
import { SpherePage } from "@/components/SpherePage/SpherePage";
import type { NotFoundContent } from "./content";

export function NotFound({ content }: { content: NotFoundContent }) {
  return (
    <SpherePage
      content={content}
      actions={<Button content={content.button} look="white" />}
      titleClass="max-w-not-found-title"
      sphereClass="size-not-found-sphere"
    />
  );
}
