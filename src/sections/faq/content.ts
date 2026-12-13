/*
 * FAQ content: everything the owner can change.
 * Layout, spacing and colours live in Faq.tsx, Questions.tsx and tokens.css.
 */
export type FaqItem = { question: string; answer: string };

export type FaqContent = {
  tag: string;
  title: string;
  subtitle: string;
  /** Five to seven read best. Only one is open at a time; all start closed. */
  items: FaqItem[];
  /** The note under the questions. */
  note: {
    title: string;
    text: string;
    /** Shown as the link; opens a new e-mail to it. */
    email: string;
  };
};

export const faqContent: FaqContent = {
  tag: "FAQ",
  title: "Answers to common questions about Atmos",
  subtitle: "Clear answers on data collection, analysis, and how climate insights are generated.",
  items: [
    {
      question: "How is climate data collected?",
      answer:
        "Data is gathered from sensors, infrastructure systems, and external providers, then unified into a single real-time stream.",
    },
    {
      question: "How often is the data updated?",
      answer: "Data is continuously updated in real time, reflecting live changes across regions and systems.",
    },
    {
      question: "What kind of data can I track?",
      answer:
        "You can monitor emissions, energy usage, industrial activity, and environmental signals across multiple regions.",
    },
    {
      question: "How does the platform generate insights?",
      answer: "The system analyzes incoming data, detects patterns, and highlights meaningful changes you can act on.",
    },
    {
      question: "Can I connect my own data sources?",
      answer: "Yes, you can integrate your own systems and combine them with external data for a complete view.",
    },
    {
      question: "Is the data reliable?",
      answer: "Data is validated and processed from multiple sources to ensure accuracy and consistency.",
    },
  ],
  note: {
    title: "Didn’t find what you were looking for?",
    text: "Reach out and we’ll help you get the answers you need.",
    email: "support@atmos.com",
  },
};
