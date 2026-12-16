import { useEffect, useState } from 'react';
import { DESKTOP_BREAKPOINT, MOBILE_BREAKPOINT, getDesktopHorizontalPadding } from '../constants/constants';
import { isMobileRequestingDesktopSite } from '../helpers/desktopSiteHelper';

export interface ViewportMetrics {
  width: number;
  height: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  desktopHorizontalPadding: number;
  isVirtualDesktop: boolean;
  virtualScale: number;
}

const VIRTUAL_DESKTOP_WIDTH = 1080;

export function useViewport(): ViewportMetrics {
  const [size, setSize] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1280,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  }));

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isVirtualDesktop =
    size.width > 0 &&
    size.height > 0 &&
    size.width < DESKTOP_BREAKPOINT &&
    isMobileRequestingDesktopSite();

  const effectiveWidth = isVirtualDesktop ? VIRTUAL_DESKTOP_WIDTH : size.width;
  const virtualScale = isVirtualDesktop ? size.width / VIRTUAL_DESKTOP_WIDTH : 1;

  return {
    width: effectiveWidth,
    height: isVirtualDesktop ? size.height / virtualScale : size.height,
    isMobile: effectiveWidth < MOBILE_BREAKPOINT,
    isTablet: effectiveWidth >= MOBILE_BREAKPOINT && effectiveWidth < DESKTOP_BREAKPOINT,
    isDesktop: effectiveWidth >= DESKTOP_BREAKPOINT,
    desktopHorizontalPadding: getDesktopHorizontalPadding(effectiveWidth),
    isVirtualDesktop,
    virtualScale,
  };
}
