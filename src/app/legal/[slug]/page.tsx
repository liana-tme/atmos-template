import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { legalPages } from "@/sections/legal/pages";
import { Legal } from "@/sections/legal/Legal";

/* Legal pages: one per file in src/sections/legal/pages/, at /legal/<slug>. Other addresses show the 404 page. */
// Every page is prerendered from generateStaticParams, so the page may wait for its slug
// (opts out of the dev-only "URL data outside Suspense" instant-navigation check).
export const instant = false;
export function generateStaticParams() {
  return legalPages.map((page) => ({ slug: page.slug }));
}

const find = (slug: string) => legalPages.find((page) => page.slug === slug);

export async function generateMetadata({ params }: PageProps<"/legal/[slug]">): Promise<Metadata> {
  const page = find((await params).slug);
  return page ? { title: `${page.title} — Atmos`, description: "Privacy policy and terms for Atmos." } : {};
}

export default async function LegalRoute({ params }: PageProps<"/legal/[slug]">) {
  const page = find((await params).slug);
  if (!page) notFound();
  return (
    <main>
      <Legal page={page} />
    </main>
  );
}
