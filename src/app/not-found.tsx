import type { Metadata } from "next";
import { notFoundContent } from "@/sections/not-found/content";
import { NotFound } from "@/sections/not-found/NotFound";

/* 404 page: shown for every address that doesn't exist. */
export const metadata: Metadata = {
  title: "Page not found — Atmos",
  description: "This page doesn’t exist or has been moved.",
  robots: { index: false },
};

export default function NotFoundPage() {
  return (
    <main>
      <NotFound content={notFoundContent} />
    </main>
  );
}
