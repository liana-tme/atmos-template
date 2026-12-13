import type { LegalPage } from "../content";

export const termsOfService: LegalPage = {
  slug: "terms-of-service",
  title: "Terms of Service",
  version: "Version 2.6",
  date: "Mar 28, 2026",
  intro:
    "These Terms of Service (“Terms”) govern your access to and use of the Atmos platform, website, and related services. By using Atmos, you agree to these Terms and fully accept responsibility for your use of the platform and services.",
  sections: [
    {
      title: "1. Use of the service",
      blocks: [
        "You agree to use Atmos only for lawful purposes and in accordance with these Terms.",
        [
          "You may not misuse, disrupt, or attempt to gain unauthorized access to the platform.",
          "You are responsible for maintaining the confidentiality of your account.",
          "You agree to provide accurate information when creating an account.",
        ],
      ],
    },
    {
      title: "2. Platform access",
      blocks: [
        "We may update, modify, or discontinue parts of the platform at any time:",
        [
          "Access to certain features may require a subscription.",
          "We reserve the right to suspend or terminate access if these Terms are violated.",
        ],
      ],
    },
    {
      title: "3. Data and content",
      blocks: [
        "You retain ownership of the data you provide to Atmos.",
        [
          "By using the platform, you grant us the right to process your data to provide and improve the service.",
          "You are responsible for ensuring that you have the right to use and share any data submitted.",
        ],
      ],
    },
    {
      title: "4. Intellectual property",
      blocks: [
        "All platform content, design, and functionality are the property of Atmos.",
        ["You may not copy, reproduce, or distribute any part of the platform without permission."],
      ],
    },
    {
      title: "5. Subscriptions and billing",
      blocks: [
        "Some features may require a paid subscription.",
        [
          "Subscription fees are billed according to your selected plan.",
          "We may change pricing with reasonable notice.",
          "Payments are non-refundable unless required by law.",
        ],
      ],
    },
    {
      title: "6. Disclaimer",
      blocks: [
        "Atmos is provided “as is” without warranties of any kind.",
        [
          "We do not guarantee that the platform will be uninterrupted or error-free.",
          "Insights and analytics are provided for informational purposes only.",
        ],
      ],
    },
    {
      title: "7. Changes to these Terms",
      blocks: [
        "We may update these Terms from time to time.",
        ["Continued use of the platform means you accept the updated Terms."],
      ],
    },
    {
      title: "8. Contact",
      blocks: [
        {
          text: "If you have questions about these Terms, contact us at: ",
          link: { label: "contact@atmos.com", href: "mailto:contact@atmos.com" },
          after: ".",
        },
      ],
    },
  ],
};
