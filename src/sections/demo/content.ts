/*
 * Demo content: everything the owner can change, including every word inside the app window picture.
 * Layout, colours and motion live in Demo.tsx, AppWindow.tsx and tokens.css.
 */
import type { IconName } from "@/components/Icon/Icon";

export type Level = {
  label: string;
  /** Shown at the right, as written ("124 MW"). */
  value: string;
  /** How full the bar is, 0 – 100. */
  level: number;
};

export type DemoContent = {
  tag: string;
  title: string;
  subtitle: string;
  /** The computer's menu bar across the top of the card. */
  menuBar: {
    app: string;
    /** The menu words after the app name (the last one is hidden on phones). */
    menus: string[];
    /** The time shown at the right, as written (a still picture, not a clock). */
    time: string;
  };
  /** The app window. */
  window: {
    /** The app name at the top of the sidebar (shown in the wordmark font). */
    brand: string;
    nav: { icon: IconName; label: string }[];
    /** The selected item under the list (highlighted). */
    assistant: string;
    settings: string;
    title: string;
    version: string;
    /** The visitor's question (right, blue). */
    question: string;
    /** The assistant's answer: a sentence, then a small data block with level bars. */
    answer: {
      text: string;
      dataTitle: string;
      levels: Level[];
    };
    /** The assistant's follow-up offer. */
    offer: string;
    placeholder: string;
    note: string;
  };
};

export const demoContent: DemoContent = {
  tag: "AI Assistant",
  title: "Interact with your data and get answers instantly",
  subtitle: "Ask questions, explore patterns, and understand energy, emissions, and systems.",
  menuBar: {
    app: "Atmos",
    menus: ["File", "Edit", "View", "Window"],
    time: "Fri 28 Mar 12:58",
  },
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
    title: "Climate Intelligence",
    version: "version 2.1",
    question: "What is the current energy distribution across sources in North America?",
    answer: {
      text: "North America shows a balanced but solar-led energy distribution across its energy infrastructure.",
      dataTitle: "Energy grid activity as of Mar 2026",
      levels: [
        { label: "Solar Farm #04", value: "124 MW", level: 90 },
        { label: "Offshore Wind", value: "89 MW", level: 56 },
        { label: "Hydro Station", value: "8 MW", level: 11 },
      ],
    },
    offer: "Would you like me to generate a detailed report based on this data?",
    placeholder: "Ask about climate insights...",
    note: "Data is updated in real time",
  },
};
