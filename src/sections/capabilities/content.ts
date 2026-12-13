/*
 * Capabilities content: everything the owner can change.
 * Layout, spacing and colours live in Capabilities.tsx, AppPicture.tsx and tokens.css.
 */
import type { IconName } from "@/components/Icon/Icon";

export type Capability = {
  /** Line icon above the name (src/components/Icon/Icon.tsx). */
  icon: IconName;
  name: string;
  /** One short line. */
  text: string;
};

export type CapabilitiesContent = {
  tag: string;
  title: string;
  subtitle: string;
  /** The app picture: the name in its sidebar and the words that surface in its word wall. */
  app: { brand: string; words: string[] };
  /** Four look best (desktop shows four in a row; tablets show the first three; phones stack them all). */
  items: Capability[];
};

export const capabilitiesContent: CapabilitiesContent = {
  tag: "Core Capabilities",
  title: "Everything you need to manage your climate data",
  subtitle: "Monitor, analyze and respond across your entire infrastructure in real time",
  app: {
    brand: "Atmos",
    words: [
      "Climate",
      "Signals",
      "Patterns",
      "Data",
      "Insights",
      "Systems",
      "Emissions",
      "Forecast",
      "Analysis",
      "Models",
      "Trends",
      "Monitoring",
      "Energy",
      "Environment",
      "Prediction",
      "Intelligence",
    ],
  },
  items: [
    { icon: "layers", name: "Connect all sources", text: "Sync data from multiple systems" },
    { icon: "brain", name: "Understand patterns", text: "Turn raw data into clear, useful insights" },
    { icon: "monitor-phone", name: "Monitor in real time", text: "Track changes across all systems" },
    { icon: "bell-ring", name: "Get instant alerts", text: "Respond to issues without delay" },
  ],
};
