/*
 * Waitlist page content: everything the owner can change.
 * Layout, spacing, colours and motion live in Waitlist.tsx and tokens.css.
 */
import type { SpherePageText } from "@/components/SpherePage/SpherePage";
import type { SocialProofContent } from "@/components/SocialProof/SocialProof";
import type { WaitlistFormContent } from "@/components/WaitlistForm/WaitlistForm";

export type WaitlistContent = SpherePageText & {
  /** The e-mail form. */
  form: WaitlistFormContent;
  /** The faces and the people count under the form. */
  proof: SocialProofContent;
};

export const waitlistContent: WaitlistContent = {
  tag: "Waitlist",
  title: "Get early access to Atmos",
  text: "Join the waitlist to get early access and see how global systems behave in real time.",
  form: {
    action: "",
    fallbackEmail: "contact@atmos.com",
    subject: "Atmos waitlist",
    field: { name: "Email", placeholder: "Enter your email", label: "Your email" },
    button: {
      idle: "Join waitlist",
      loading: "Sending",
      success: "You’re in!",
      prepared: "Press Send",
      error: "Try again",
    },
    successHref: "/thanks",
  },
  proof: {
    faces: [
      { src: "/images/waitlist/face-1.jpg", alt: "Smiling woman with a dark bob, wearing a mauve blazer" },
      { src: "/images/waitlist/face-2.jpg", alt: "Smiling man with short dark hair and glasses, wearing a dark blazer" },
      { src: "/images/waitlist/face-3.jpg", alt: "Smiling woman with a dark bob, wearing a pink blazer, in warm light" },
    ],
    prefix: "Join",
    from: 1200,
    to: 1284,
    suffix: "people on the waitlist",
  },
};
