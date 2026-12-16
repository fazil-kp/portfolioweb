import React from 'react';
import { useViewport } from '../hooks/useViewport';
import { HomeScreen } from '../../views/home/HomeScreen';

export const PortfolioPlaceHolder: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const { isDesktop } = useViewport();

  return (
    <div className="min-h-screen w-full bg-white">
      <div className="flex w-full flex-col">
        <div style={{ height: isDesktop ? 36 : 20 }} />
        {children ?? <HomeScreen />}
        <div className="h-5" />
      </div>
    </div>
  );
};
