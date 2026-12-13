import type { Metadata } from "next";
import { waitlistContent } from "@/sections/waitlist/content";
import { Waitlist } from "@/sections/waitlist/Waitlist";

/* Waitlist page: the e-mail form (the "Join waitlist" buttons lead here). */
export const metadata: Metadata = {
  title: "Join Atmos — Early Access",
  description: "Request early access to Atmos. Enter your email to join the waitlist.",
};

export default function WaitlistPage() {
  return (
    <main>
      <Waitlist content={waitlistContent} />
    </main>
  );
}
