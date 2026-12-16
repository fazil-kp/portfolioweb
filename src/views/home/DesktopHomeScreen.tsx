import React from 'react';
import { useViewport } from '../../core/hooks/useViewport';
import { Address } from './widgets/Address';
import { AllPhotos } from './widgets/AllPhotos';
import { Certificate } from './widgets/Certificate';
import { CopyRights } from './widgets/CopyRights';
import { DownloadResume } from './widgets/DownloadResume';
import {
  ENGINEERING_ROW_DESKTOP_HEIGHT,
  EngineeringBlueprintCard,
} from './widgets/EngineeringBlueprintCard';
import { FdeSpotlightCard } from './widgets/FdeSpotlightCard';
import { FeaturedBuildsCard } from './widgets/FeaturedBuildsCard';
import { FlutterContributionCard } from './widgets/FlutterContributionCard';
import { FlutterTips } from './widgets/FlutterTips';
import { Footer } from './widgets/Footer';
import { GitHubProfile } from './widgets/GitHubProfile';
import { Introduction } from './widgets/Introduction';
import { MainDetails } from './widgets/MainDetails';
import { ProjectsShowcaseCard } from './widgets/ProjectsShowcaseCard';
import { Testimony } from './widgets/Testimony';
import { VisitInstagram, VisitLinkedin } from './widgets/VisitLinkedin';
import { VisitPackages } from './widgets/VisitPackages';
import { VisitWhatsApp } from './widgets/VisitWhatsApp';
import {
  ShazvajewelsWebsite,
  UdayakascWebsite,
  VijayajalakamWebsite,
  WazbulkWebsite,
} from './widgets/WebsiteMoc';

export const DesktopHomeScreen: React.FC = () => {
  const { desktopHorizontalPadding } = useViewport();

  return (
    <div
      className="flex w-full flex-col gap-5"
      style={{
        paddingLeft: desktopHorizontalPadding,
        paddingRight: desktopHorizontalPadding,
      }}
    >
      {/* Top 2-column Bento Grid */}
      <div className="flex items-start gap-5">
        {/* First Column */}
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <Introduction />

          <div className="flex items-start gap-5">
            <div className="min-w-0 flex-1">
              <UdayakascWebsite />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-5">
              <Address />
              <VisitLinkedin />
              <VisitInstagram />
              <VisitWhatsApp />
              <GitHubProfile />
            </div>
          </div>

          <FeaturedBuildsCard />
        </div>

        {/* Second Column */}
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <div className="flex items-start gap-5">
            <div className="flex min-w-0 flex-1 flex-col gap-5">
              <AllPhotos />
              <FdeSpotlightCard />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-5">
              <DownloadResume />
              <WazbulkWebsite />
            </div>
          </div>

          <MainDetails />

          <div className="flex items-start gap-5">
            <div className="min-w-0 flex-1">
              <Certificate />
            </div>
            <div className="min-w-0 flex-1">
              <VisitPackages />
            </div>
          </div>
        </div>
      </div>

      {/* Projects Showcase (Full Row) */}
      <ProjectsShowcaseCard />

      {/* Vijayajalakam + Shazva Jewels + Engineering Blueprint (Same Row, Same Height) */}
      <div className="flex items-stretch gap-5">
        <div className="min-w-0 flex-[3]">
          <VijayajalakamWebsite containerHeight={ENGINEERING_ROW_DESKTOP_HEIGHT} />
        </div>
        <div className="min-w-0 flex-[3]">
          <ShazvajewelsWebsite containerHeight={ENGINEERING_ROW_DESKTOP_HEIGHT} />
        </div>
        <div className="min-w-0 flex-[6]">
          <EngineeringBlueprintCard />
        </div>
      </div>

      {/* Flutter Contribution (40%) + Flutter Tips (60%) */}
      <div className="flex items-start gap-5">
        <div className="min-w-0 flex-[4]">
          <FlutterContributionCard />
        </div>
        <div className="min-w-0 flex-[6]">
          <FlutterTips />
        </div>
      </div>

      {/* Testimony */}
      <Testimony />

      {/* Footer */}
      <Footer />
      <div className="h-[10px]" />
      <CopyRights />
      <div className="h-[10px]" />
    </div>
  );
};
