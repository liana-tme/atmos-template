/*
 * How it works content: everything the owner can change.
 * Layout, spacing and colours live in HowItWorks.tsx and tokens.css.
 */
import type { ButtonContent } from "@/components/Button/Button";
import type { IconName } from "@/components/Icon/Icon";

export type Step = {
  /** Icon beside the step's name: "database", "chart-line" or "gauge" (src/components/Icon/Icon.tsx). */
  icon: IconName;
  name: string;
  /** One sentence. Leave it out to show chips instead. */
  text?: string;
  /** Short labels shown as chips instead of the text (two words each). */
  chips?: string[];
};

export type HowItWorksContent = {
  tag: string;
  title: string;
  subtitle: string;
  button: ButtonContent;
  /** Three steps look best; each is separated by a thin line. */
  steps: Step[];
};

export const howItWorksContent: HowItWorksContent = {
  tag: "How it works",
  title: "Manage your climate data from source to insights",
  subtitle: "Collect data, process it through analysis, and surface key metrics you can track.",
  button: { label: "Join waitlist", href: "/waitlist" },
  steps: [
    {
      icon: "database",
      name: "Data Collection",
      text: "Collect emissions and environmental data from sensors, infrastructure, and external sources in real time.",
    },
    {
      icon: "chart-line",
      name: "System Analysis",
      text: "Analyze environmental performance, detect patterns, and monitor system behavior continuously.",
    },
    {
      icon: "gauge",
      name: "Live Metrics",
      chips: ["Carbon Output", "Energy Usage", "Emission Trends", "Climate Signals"],
    },
  ],
};
