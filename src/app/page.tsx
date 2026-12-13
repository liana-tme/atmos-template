import { aboutContent } from "@/sections/about/content";
import { About } from "@/sections/about/About";
import { capabilitiesContent } from "@/sections/capabilities/content";
import { Capabilities } from "@/sections/capabilities/Capabilities";
import { demoContent } from "@/sections/demo/content";
import { Demo } from "@/sections/demo/Demo";
import { globalStatsContent } from "@/sections/global-stats/content";
import { GlobalStats } from "@/sections/global-stats/GlobalStats";
import { faqContent } from "@/sections/faq/content";
import { Faq } from "@/sections/faq/Faq";
import { ctaContent } from "@/sections/cta/content";
import { Cta } from "@/sections/cta/Cta";
import { featuresContent } from "@/sections/features/content";
import { Features } from "@/sections/features/Features";
import { heroContent } from "@/sections/hero/content";
import { howItWorksContent } from "@/sections/how-it-works/content";
import { HowItWorks } from "@/sections/how-it-works/HowItWorks";
import { Hero } from "@/sections/hero/Hero";

/* Home: sections are added here one by one, top to bottom. */
export default function Home() {
  return (
    <main className="relative">
      <Hero content={heroContent} />
      <About content={aboutContent} />
      <HowItWorks content={howItWorksContent} />
      <Demo content={demoContent} />
      <Features content={featuresContent} />
      <Capabilities content={capabilitiesContent} />
      <GlobalStats content={globalStatsContent} />
      <Faq content={faqContent} />
      <Cta content={ctaContent} />
    </main>
  );
}
