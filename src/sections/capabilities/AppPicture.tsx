/*
 * AppPicture: the Atmos app drawn from text and stripes (a picture, not an interface), --spacing-caps-app-max wide at
 * most and --spacing-caps-app-h tall, rounded --radius-window, page colour, fading out at its bottom (--window-fade,
 * then --caps-fade over the last --spacing-caps-fade). All lines --color-white-4.
 *  - Title bar with the three window dots.
 *  - Sidebar (--spacing-caps-sidebar): the wordmark, a line, three striped blocks.
 *  - Main area: the word wall (WordWall) in a thin frame — desktop: at the bottom left, partly under a small window
 *    (dots, "+", two striped blocks) at the right; tablet & phone: the wall fills the area.
 * Phones: the picture keeps --spacing-caps-app and the card crops it at the right.
 */
import { Icon } from "@/components/Icon/Icon";
import { WordWall } from "@/components/WordWall/WordWall";
import styles from "./Capabilities.module.css";
import type { CapabilitiesContent } from "./content";

function Dots() {
  return (
    <div className="flex items-center gap-window-dots">
      <span className="size-window-dot rounded-full bg-error" />
      <span className="size-window-dot rounded-full bg-warning" />
      <span className="size-window-dot rounded-full bg-success" />
    </div>
  );
}

const block = `rounded-caps-block border border-white-4 ${styles.hatch}`;

export function AppPicture({ content }: { content: CapabilitiesContent["app"] }) {
  return (
    <div
      aria-hidden="true"
      className={`relative z-1 flex h-caps-app-h w-caps-app shrink-0 flex-col overflow-hidden rounded-window bg-page md:w-full md:max-w-caps-app-max ${styles.window}`}
    >
      <div className="flex h-window-bar shrink-0 items-center border-b border-white-4 px-window-pad">
        <Dots />
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Sidebar */}
        <div className="flex w-caps-sidebar shrink-0 flex-col gap-window-pad border-r border-white-4 p-window-pad">
          <div className="flex flex-col gap-window-pad">
            <p className="type-logo-sm">{content.brand}</p>
            <span className="h-hairline bg-white-4" />
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-ui-m">
            <span className={`h-caps-side-1 shrink-0 ${block}`} />
            <span className={`h-caps-side-2 shrink-0 ${block}`} />
            <span className={`min-h-0 flex-1 ${block}`} />
          </div>
        </div>

        {/* Main area */}
        <div className="relative flex min-w-0 flex-1 p-caps-main pb-caps-main-bottom">
          <div className="flex flex-1 rounded-caps-block border border-white-4 bg-page p-caps-wall-frame lg:absolute lg:bottom-caps-wall-bottom lg:left-caps-wall-left lg:h-caps-wall-h lg:w-caps-wall-share lg:max-w-caps-wall">
            <WordWall words={content.words} className="min-w-0 flex-1" />
          </div>

          <div className="absolute top-1/2 right-caps-panel-right hidden h-caps-panel-h w-caps-panel -translate-y-1/2 flex-col gap-caps-panel-gap rounded-ui border border-white-4 bg-page lg:flex">
            <div className="flex h-window-bar shrink-0 items-center justify-between border-b border-white-4 px-window-pad">
              <Dots />
              <Icon name="plus" className="size-caps-icon text-text-muted" />
            </div>
            <span className={`mx-caps-panel-pad h-caps-panel-block shrink-0 ${block}`} />
            <span className={`mx-caps-panel-pad h-caps-panel-block-2 shrink-0 ${block}`} />
          </div>
        </div>
      </div>

      <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-caps-fade ${styles.fade}`} />
    </div>
  );
}
