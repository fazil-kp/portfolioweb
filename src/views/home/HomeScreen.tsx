import React from 'react';
import { useViewport } from '../../core/hooks/useViewport';
import { DesktopHomeScreen } from './DesktopHomeScreen';
import { MobileHomeScreen } from './MobileHomeScreen';

export const HomeScreen: React.FC = () => {
  const { isDesktop } = useViewport();
  return isDesktop ? <DesktopHomeScreen /> : <MobileHomeScreen />;
};
