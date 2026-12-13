/*
 * Features content: everything the owner can change.
 * Layout, spacing and colours live in Features.tsx, its pictures and tokens.css.
 */
import type { IconName } from "@/components/Icon/Icon";

export type FeatureItem = {
  /** Line icon in the box beside the item (src/components/Icon/Icon.tsx). */
  icon: IconName;
  name: string;
  /** One short line. */
  text: string;
};

export type Feature = {
  tag: string;
  title: string;
  subtitle: string;
  /** Three items look best. */
  items: FeatureItem[];
};

/** A figure in the overview picture. `trend` picks the small mark beside it. */
export type OverviewStat = {
  value: string;
  label: string;
  trend?: "up" | "up-right" | "done";
  /** A small green grade after the value (e.g. "A+"); replaces the trend mark. */
  grade?: string;
  /** Other readings the figure rolls through, now and then, to look live (leave out to keep it still). */
  readings?: string[];
};

export type FeaturesContent = {
  /** Three blocks: the overview picture goes with the first, the team picture with the second, alerts with the third. */
  features: [Feature, Feature, Feature];
  overview: {
    title: string;
    subtitle: string;
    /** Two rows of two figures. */
    stats: [OverviewStat, OverviewStat, OverviewStat, OverviewStat];
  };
  team: {
    title: string;
    link: string;
    member: {
      name: string;
      role: string;
      /** A square photo, at least 80 × 80. */
      photo: string;
    };
    details: { icon: IconName; label: string; value: string }[];
    menu: { icon: IconName; label: string }[];
    /** Which menu item the pointer starts on (0 = first); it then walks through them all. */
    activeItem: number;
  };
  alerts: {
    eyebrow: string;
    title: string;
    notice: {
      title: string;
      /** The alert text: the part in `highlight` is shown in accent blue. */
      before: string;
      highlight: string;
      after: string;
    };
  };
};

export const featuresContent: FeaturesContent = {
  features: [
    {
      tag: "Unified System",
      title: "Bring all your data together into one clear system",
      subtitle: "Combine your data from different sources into one place you can actually use.",
      items: [
        { icon: "database", name: "Connect all data sources", text: "Sync data from multiple systems" },
        { icon: "users", name: "Work as one team", text: "Share insights and act faster" },
        { icon: "cloud-alert", name: "Catch issues early", text: "Spot anomalies before they grow" },
      ],
    },
    {
      tag: "Team Workflow",
      title: "Work together across teams and regions in real time",
      subtitle: "Collaborate on data, share insights and align decisions across your entire organization.",
      items: [
        { icon: "users", name: "Share insights across teams", text: "Keep everyone aligned with the same data" },
        { icon: "message-more", name: "Collaborate in real time", text: "Work together without delays or silos" },
        { icon: "circle-check", name: "Align decisions faster", text: "Turn insights into action instantly" },
      ],
    },
    {
      tag: "Early Alerts",
      title: "Detect potential issues before they impact your operations",
      subtitle: "Stay ahead of risks by identifying anomalies and unusual patterns as they emerge.",
      items: [
        { icon: "pulse", name: "Monitor unusual patterns", text: "Track unexpected changes in your data" },
        { icon: "bell-ring", name: "Get instant alerts", text: "Be notified as soon as something shifts" },
        { icon: "octagon-alert", name: "Act before it escalates", text: "Respond early and reduce impact" },
      ],
    },
  ],
  overview: {
    title: "Unified system overview",
    subtitle: "Real-time metrics across all connected sources.",
    stats: [
      { value: "42.1 g/kWh", label: "Carbon intensity", trend: "up", readings: ["42.4 g/kWh", "42.3 g/kWh", "42.7 g/kWh"] },
      { value: "1.8k MW", label: "Energy usage", trend: "up-right", readings: ["1.9k MW", "1.8k MW", "2.0k MW"] },
      { value: "2032-2048", label: "Net zero target", trend: "done" },
      { value: "98 / 100", label: "Compliance score", grade: "A+" },
    ],
  },
  team: {
    title: "Team member",
    link: "Open profile",
    member: { name: "Sofia Novak", role: "Climate Analyst", photo: "/images/features/team-member.jpg" },
    details: [
      { icon: "map-pinned", label: "Region", value: "EU Central (Western Europe)" },
      { icon: "clipboard-list", label: "Responsibility", value: "Emission monitoring & reporting" },
    ],
    menu: [
      { icon: "scan-eye", label: "View activity" },
      { icon: "message-more", label: "Message" },
      { icon: "calendar-check", label: "Assign task" },
    ],
    activeItem: 1,
  },
  alerts: {
    eyebrow: "24/7",
    title: "Monitoring",
    notice: {
      title: "Emissions spike detected",
      before: "Carbon intensity increased by ",
      highlight: "+18% in EU Central (Frankfurt)",
      after: ", driven by industrial output over the last 24 hours.",
    },
  },
};
