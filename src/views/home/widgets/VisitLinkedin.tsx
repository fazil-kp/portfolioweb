import React from 'react';
import { PortfolioConst, openExternalUrl } from '../../../core/constants/constants';
import { CustomStatusCard } from '../../../core/widgets/CustomStatusCard';

export const VisitLinkedin: React.FC = () => {
  return (
    <CustomStatusCard
      logoPath="/assets/icons/linkedIn.png"
      text="Let's connect on LinkedIn"
      backgroundColor="#f0f6f9"
      onTap={() => openExternalUrl(PortfolioConst.linkedInUrl)}
    />
  );
};

export const VisitInstagram: React.FC = () => {
  return (
    <CustomStatusCard
      logoPath="/assets/icons/instagram.png"
      text="Follow me on Instagram"
      backgroundColor="#fff3fc"
      onTap={() => openExternalUrl(PortfolioConst.instagramUrl)}
    />
  );
};

export const VisitPubDev: React.FC = () => {
  return (
    <CustomStatusCard
      logoPath="/assets/icons/dart.png"
      text="Explore packages on pub.dev"
      backgroundColor="#eff6ff"
      onTap={() => openExternalUrl(PortfolioConst.pubUrl)}
    />
  );
};
