export function isMobileRequestingDesktopSite(): boolean {
  if (typeof window === 'undefined') return false;

  const nav = window.navigator;
  const userAgent = nav.userAgent.toLowerCase();
  const platform = (nav.platform ?? '').toLowerCase();
  const maxTouchPoints = nav.maxTouchPoints ?? 0;

  const screenWidth = window.screen?.width ?? 0;
  const screenHeight = window.screen?.height ?? 0;
  const hasValidScreen = screenWidth > 0 && screenHeight > 0;
  const minScreenSide = hasValidScreen ? Math.min(screenWidth, screenHeight) : Infinity;
  const isPhoneSizedHardware = minScreenSide < 600;

  if (!isPhoneSizedHardware) return false;

  const hasMobileTokenInUA =
    userAgent.includes('android') ||
    userAgent.includes('iphone') ||
    userAgent.includes('ipad') ||
    userAgent.includes('ipod') ||
    userAgent.includes('mobile');

  if (!hasMobileTokenInUA && maxTouchPoints > 0) {
    return true;
  }

  if (platform.startsWith('mac') && maxTouchPoints > 2) {
    return true;
  }

  const visualScale = window.visualViewport?.scale ?? 1.0;
  const innerWidth = window.innerWidth ?? 0;
  if (visualScale < 0.9 && innerWidth > screenWidth) {
    return true;
  }

  return false;
}
