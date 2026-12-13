/*
 * Chip: a small see-through plate with a short label (XS, muted grey): --color-white-4 fill, a thin
 * --color-white-8 outline drawn inside, rounded --radius-chip. Not a button: it doesn't react to the pointer.
 */
export function Chip({ children }: { children: string }) {
  return (
    <span className="type-xs inline-flex items-center rounded-chip bg-white-4 px-chip-x py-chip-y whitespace-nowrap text-text-muted inset-ring inset-ring-white-8">
      {children}
    </span>
  );
}
