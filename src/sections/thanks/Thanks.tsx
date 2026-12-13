/*
 * Thanks (the /thanks page, after the waitlist form): the SpherePage frame (tag, title, line, sphere and sky)
 * with the social buttons in the heading, --spacing-sphere-page-heading under the line.
 */
import { SocialButtons } from "@/components/SocialButtons/SocialButtons";
import { SpherePage } from "@/components/SpherePage/SpherePage";
import type { ThanksContent } from "./content";

export function Thanks({ content }: { content: ThanksContent }) {
  return <SpherePage content={content} actions={<SocialButtons links={content.social} />} />;
}
