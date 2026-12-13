import type { LegalPage } from "../content";

export const privacyPolicy: LegalPage = {
  slug: "privacy-policy",
  title: "Privacy Policy",
  version: "Version 2.8",
  date: "Mar 28, 2026",
  intro:
    "Atmos (“we”, “our”, or “us”) respects your privacy and is committed to protecting your information. This Privacy Policy explains how data is collected, used, and securely safeguarded when using the Atmos platform, website, and related services, including any interactions with our tools and features and technologies.",
  sections: [
    {
      title: "1. Information we collect",
      blocks: [
        "We may collect the following types of information:",
        [
          "Information you provide directly, such as your name, email address, and account details.",
          "Environmental and system data processed through integrations, sensors, and connected infrastructure.",
          "Usage data, including interactions with the platform, device information, and analytics.",
          "Communications with our team, including support requests and feedback.",
        ],
      ],
    },
    {
      title: "2. How we use your information",
      blocks: [
        "Your information is used to:",
        [
          "Provide and improve environmental monitoring and analytics.",
          "Deliver insights, dashboards, and system performance data.",
          "Operate, maintain, and optimize the Atmos platform.",
          "Communicate updates, support responses, and important notifications.",
          "Ensure security, stability, and compliance with applicable laws.",
        ],
      ],
    },
    {
      title: "3. Data processing",
      blocks: [
        "Our processing principles:",
        [
          "Data is processed to provide accurate environmental insights and system analysis.",
          "We do not sell identifiable personal data to third parties.",
          "Data processing is limited to what is necessary to operate and improve the platform.",
        ],
      ],
    },
    {
      title: "4. Data sharing",
      blocks: [
        "We may share data only with:",
        [
          "Trusted service providers, including hosting, analytics, and infrastructure partners.",
          "Legal authorities, if required by law or regulation.",
        ],
        "All partners are required to protect your data and use it only for the services they provide.",
      ],
    },
    {
      title: "5. Data security",
      blocks: [
        "We implement industry-standard security measures to protect your information. However, no system can guarantee complete security, and we cannot ensure absolute protection of transmitted data.",
      ],
    },
    {
      title: "6. Your rights",
      blocks: [
        "Depending on your location, you may have the right to:",
        [
          "Access, update, or delete your personal data.",
          "Request restriction or portability of your data.",
          "Withdraw consent for certain data processing activities.",
        ],
      ],
    },
    {
      title: "7. Contact us",
      blocks: [
        {
          text: "If you have questions about this Privacy Policy or your data, contact us at: ",
          link: { label: "contact@atmos.com", href: "mailto:contact@atmos.com" },
        },
      ],
    },
  ],
};
