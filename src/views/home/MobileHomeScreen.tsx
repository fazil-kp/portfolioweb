import React from 'react';
import { Address } from './widgets/Address';
import { AllPhotos } from './widgets/AllPhotos';
import { Certificate } from './widgets/Certificate';
import { CopyRights } from './widgets/CopyRights';
import { DownloadResume } from './widgets/DownloadResume';
import { EngineeringBlueprintCard } from './widgets/EngineeringBlueprintCard';
import { EngineeringToolboxRow } from './widgets/FeaturedBuildsCard';
import { FlutterContributionCard } from './widgets/FlutterContributionCard';
import { FlutterTips } from './widgets/FlutterTips';
import { Footer } from './widgets/Footer';
import { GitHubProfile } from './widgets/GitHubProfile';
import { Introduction } from './widgets/Introduction';
import { MainDetails } from './widgets/MainDetails';
import { ProjectsShowcaseCard } from './widgets/ProjectsShowcaseCard';
import { Testimony } from './widgets/Testimony';
import { VisitPackages } from './widgets/VisitPackages';
import {
  ShazvajewelsWebsite,
  UdayakascWebsite,
  VijayajalakamWebsite,
  WazbulkWebsite,
} from './widgets/WebsiteMoc';

export const MobileHomeScreen: React.FC = () => {
  return (
    <div className="flex w-full flex-col gap-5 px-[15px]">
      <AllPhotos />
      <Introduction />
      <MainDetails />
      <DownloadResume />
      <Address />
      <GitHubProfile />
      <VisitPackages />
      <Certificate />
      <ProjectsShowcaseCard />
      <EngineeringToolboxRow />
      <EngineeringBlueprintCard />
      <FlutterContributionCard />
      <FlutterTips />
      <VijayajalakamWebsite />
      <UdayakascWebsite />
      <WazbulkWebsite />
      <ShazvajewelsWebsite />
      <Testimony />
      <Footer />
      <div className="h-[5px]" />
      <CopyRights />
      <div className="h-[30px]" />
    </div>
  );
};
