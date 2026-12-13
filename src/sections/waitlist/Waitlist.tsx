/*
 * Waitlist (the /waitlist page): the SpherePage frame (tag, title, line, sphere and sky) with the e-mail form
 * and, under it, the people line (faces and a number counting up), --spacing-sphere-page-parts apart.
 */
import { SocialProof } from "@/components/SocialProof/SocialProof";
import { SpherePage } from "@/components/SpherePage/SpherePage";
import { WaitlistForm } from "@/components/WaitlistForm/WaitlistForm";
import type { WaitlistContent } from "./content";

export function Waitlist({ content }: { content: WaitlistContent }) {
  return (
    <SpherePage content={content}>
      <WaitlistForm content={content.form} />
      <SocialProof content={content.proof} />
    </SpherePage>
  );
}
