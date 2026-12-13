/*
 * Tag: the small uppercase label above a section's title (Trispace, accent blue).
 */
export function Tag({ children, className = "" }: { children: string; className?: string }) {
  return <p className={`type-tag ${className}`}>{children}</p>;
}
