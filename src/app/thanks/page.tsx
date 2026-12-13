import type { Metadata } from "next";
import { thanksContent } from "@/sections/thanks/content";
import { Thanks } from "@/sections/thanks/Thanks";

/* Thanks page: where the waitlist form leads once the address is sent. */
export const metadata: Metadata = {
  title: "You’re on the list — Atmos",
  description: "Your request was received. We’ll notify you when Atmos becomes available.",
  robots: { index: false },
};

export default function ThanksPage() {
  return (
    <main>
      <Thanks content={thanksContent} />
    </main>
  );
}
