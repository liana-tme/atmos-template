/*
 * Global Stats content: everything the owner can change.
 * Layout, spacing and colours live in GlobalStats.tsx, the Globe component and tokens.css.
 */
import type { GlobeMarker } from "@/components/Globe/Globe";

export type Stat = {
  /** The figure, short: "42.1 g/kWh", "+4.8%", "Stable grid". */
  value: string;
  label: string;
};

export type GlobalStatsContent = {
  tag: string;
  title: string;
  subtitle: string;
  /** Left of the globe (on phones: above it). Three look best. */
  left: Stat[];
  /** Right of the globe (hidden on phones). Three look best. */
  right: Stat[];
  /** What the globe shows, for screen readers. */
  globeLabel: string;
  /** Glowing points on the globe, by latitude and longitude. */
  markers: GlobeMarker[];
  /** The words next to the live dot under the globe (the live date and time follow). */
  live: string;
};

export const globalStatsContent: GlobalStatsContent = {
  tag: "Global Signals",
  title: "Understand what’s happening across the planet",
  subtitle: "Track emissions, energy and system activity in real time across regions",
  left: [
    { value: "42.1 g/kWh", label: "Carbon emissions" },
    { value: "+4.8%", label: "Industrial output" },
    { value: "1.8k MW", label: "Energy demand" },
  ],
  right: [
    { value: "+18% emissions", label: "EU Central" },
    { value: "Stable grid", label: "US West" },
    { value: "+9% surge", label: "Asia Pacific" },
  ],
  globeLabel: "A turning globe with the active regions marked",
  markers: [
    { lat: 40, lng: -74 },
    { lat: 34, lng: -118 },
    { lat: 51, lng: 0 },
    { lat: 1, lng: 104 },
    { lat: -23, lng: -26 },
  ],
  live: "Active regions",
};
