import { BlazingDealsSection } from "./components/blazzing-deals";
import { BuzzingDestinationSection } from "./components/buzzing-destination";
import { ExclusiveSection } from "./components/exclusive";
import { ExploreGhanaSection } from "./components/explore-ghana";
import { ForYouSection } from "./components/for-you";
import { GhanaTopTenSection } from "./components/ghana-top-ten";
import { GlobalHighlightsSection } from "./components/global-highlights";
import { HeroSection } from "./components/hero";
import { HiddenGemsSection } from "./components/hidden-gems";
import { HotWeekSection } from "./components/hot-week";
import { SpotlightSection } from "./components/spotlight";
import { UnmissableSection } from "./components/unmissable";

import { FullWidth } from "@/components/layout/Shell";

export function Home() {
  return (
    <main className="flex justify-center">
      <div className="w-full">
        {/* Primary constrained content */}
        <div className="w-full max-w-[1440px] md:px-[39px] mx-auto">
          <HeroSection />
          <SpotlightSection />
          <HotWeekSection />
          <UnmissableSection />
          <ExclusiveSection />
          <ForYouSection />
          <BuzzingDestinationSection />
          <BlazingDealsSection />
          <HiddenGemsSection />
        </div>

        {/* Full-bleed band with constrained inner content: Explore Ghana */}
        <FullWidth className="bg-surface-card">
          <div className="w-full max-w-[1440px] md:px-[39px] mx-auto">
            <ExploreGhanaSection />
            <GhanaTopTenSection />
          </div>
        </FullWidth>

        {/* Remaining constrained content */}
        <div className="w-full max-w-[1440px] md:px-[39px] pb-16 mx-auto">
          <GlobalHighlightsSection />
        </div>
      </div>
    </main>
  );
}
