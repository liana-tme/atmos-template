# Hero

The first screen of the home page. A night sky — stars on black, a blue glow rising from the bottom, a softly
turning sphere of glowing points — with the title on the right and the big wordmark across the bottom. The hero
stays in place while the rest of the page scrolls over it, so this sky is the backdrop of the whole home page:
the stars turn and grow and the sphere shrinks, moves and fades as you scroll. The sphere's points move away
from the mouse pointer.

| What you can change | Where |
|---|---|
| Title | `content.ts` → `title` (about five words) |
| Wordmark | `content.ts` → `wordmark` (your brand name; it always fills the width) |

The sphere and the stars are drawn by the site itself (no pictures, no 3D library) and pause when nobody can
see them, so the page stays light. With "reduce motion" on, the sky stays still.
