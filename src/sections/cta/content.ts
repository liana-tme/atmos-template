/*
 * CTA content: everything the owner can change.
 * Layout, spacing and colours live in Cta.tsx, OverviewWindow.tsx and tokens.css.
 */
import type { ButtonContent } from "@/components/Button/Button";
import type { IconName } from "@/components/Icon/Icon";

export type CtaStat = {
  value: string;
  label: string;
  /** A small mark after the value: rising (red), rising slowly (yellow), done (green). */
  trend?: "up" | "up-right" | "done";
  /** A small green grade after the value (e.g. "A+"); replaces the trend mark. */
  grade?: string;
};

export type CtaContent = {
  tag: string;
  title: string;
  button: ButtonContent;
  /** The picture of the app under the button (a picture only: nothing in it can be clicked). */
  window: {
    brand: string;
    /** The first item is shown selected. */
    nav: { icon: IconName; label: string }[];
    assistant: string;
    settings: string;
    title: string;
    subtitle: string;
    /** Two cards of two figures. */
    stats: [CtaStat, CtaStat, CtaStat, CtaStat];
    chart: {
      title: string;
      subtitle: string;
      ranges: string[];
      /** The scale at the left, top to bottom. */
      scale: string[];
      /** Along the bottom. */
      months: string[];
    };
  };
};

export const ctaContent: CtaContent = {
  tag: "Get Started",
  title: "Start exploring global climate data today",
  button: { label: "Join waitlist", href: "/waitlist" },
  window: {
    brand: "Atmos",
    nav: [
      { icon: "layout", label: "Overview" },
      { icon: "pulse", label: "Live Data" },
      { icon: "chart-line-up", label: "Analytics" },
      { icon: "file-text", label: "Reports" },
    ],
    assistant: "Assistant",
    settings: "Settings",
    title: "Global system overview",
    subtitle: "Energy, emissions, and system data in one view.",
    stats: [
      { value: "42.1 g/kWh", label: "Carbon intensity", trend: "up" },
      { value: "1.8k MW", label: "Energy usage", trend: "up-right" },
      { value: "2032-2048", label: "Net zero target", trend: "done" },
      { value: "98 / 100", label: "Compliance score", grade: "A+" },
    ],
    chart: {
      title: "Scope 1 & 2 Emissions",
      subtitle: "Real-time metrics from global sensor networks.",
      ranges: ["1D", "1M", "1Y"],
      scale: ["10.1%", "6.0%", "3.0%", "0.0%"],
      months: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN"],
    },
  },
};
