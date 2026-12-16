import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RefreshCw } from 'lucide-react';
import { openExternalUrl, hexWithAlpha, mixWithWhite } from '../constants/constants';
import { useAppSelector } from '../store/hooks';

function displayHostFor(url: string): string {
  try {
    return new URL(url).host || url;
  } catch {
    return url;
  }
}

interface CustomWebViewProps {
  height: number;
  width: number;
  url: string;
  virtualWidth?: number;
}

/**
 * Exact iPhone mockup frame with live scaled iframe inside.
 * Matches measured screen ratios from `/assets/images/iphone_moc.png` (760x1535).
 */
export const CustomWebView: React.FC<CustomWebViewProps> = ({
  height,
  width,
  url,
  virtualWidth = 412,
}) => {
  const webViewsMounted = useAppSelector((state) => state.portfolio.webViewsMounted);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const currentKey = `${url}_${virtualWidth}`;
  const showPlaceholder = loadedKey !== currentKey;
  const host = displayHostFor(url);

  const mocAspectRatio = 760 / 1535;
  const screenWidthRatio = 676 / 760;
  const screenHeightRatio = 1463 / 1535;
  const screenRadiusRatio = 78 / 760;

  const fitWidth = Math.min(width, height * mocAspectRatio);
  const fitHeight = fitWidth / mocAspectRatio;
  const viewportWidth = fitWidth * screenWidthRatio;
  const viewportHeight = fitHeight * screenHeightRatio;
  const screenRadius = fitWidth * screenRadiusRatio;

  const virtualHeight = virtualWidth * (viewportHeight / viewportWidth);
  const scale = viewportWidth / virtualWidth;

  useEffect(() => {
    const timer = window.setTimeout(() => setLoadedKey(currentKey), 2600);
    return () => window.clearTimeout(timer);
  }, [currentKey]);

  return (
    <div
      className="relative flex items-center justify-center overflow-hidden rounded-[40px] bg-contain bg-center bg-no-repeat"
      style={{
        height,
        width,
        backgroundImage: 'url("/assets/images/iphone_moc.png")',
      }}
    >
      <div
        className="relative overflow-hidden bg-white"
        style={{
          width: viewportWidth,
          height: viewportHeight,
          borderRadius: screenRadius,
        }}
      >
        {showPlaceholder && <WebViewLoadingPlaceholder host={host} />}
        {webViewsMounted && (
          <iframe
            key={currentKey}
            src={url}
            title={host}
            onLoad={() => setLoadedKey(currentKey)}
            loading="lazy"
            className="border-0 bg-white"
            style={{
              width: virtualWidth,
              height: virtualHeight,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          />
        )}
      </div>
    </div>
  );
};

interface LiveBrowserWebViewProps {
  url: string;
  accent: string;
  height?: number;
  desktopVirtualWidth?: number;
}

export const LiveBrowserWebView: React.FC<LiveBrowserWebViewProps> = ({
  url,
  accent,
  height = 460,
  desktopVirtualWidth = 1280,
}) => {
  const webViewsMounted = useAppSelector((state) => state.portfolio.webViewsMounted);
  const [reloadTick, setReloadTick] = useState(0);
  const currentKey = `${url}_${reloadTick}`;
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const showPlaceholder = loadedKey !== currentKey;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [boxSize, setBoxSize] = useState({ width: 720, height: height - 48 });

  const displayHost = displayHostFor(url);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoadedKey(currentKey), 2600);
    return () => window.clearTimeout(timer);
  }, [currentKey]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        setBoxSize({
          width: Math.max(1, entry.contentRect.width),
          height: Math.max(1, entry.contentRect.height),
        });
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scale = boxSize.width / desktopVirtualWidth;
  const virtualHeight = desktopVirtualWidth * (boxSize.height / boxSize.width);

  return (
    <div
      className="flex w-full flex-col overflow-hidden rounded-[16px] border border-[#E6E8F0] bg-white"
      style={{ height }}
    >
      {/* Browser Chrome Bar */}
      <div className="flex items-center bg-white px-[14px] py-[9px]">
        <div className="flex items-center gap-[5px]">
          <span className="h-2 w-2 rounded-full bg-[#E4E4EB]" />
          <span className="h-2 w-2 rounded-full bg-[#E4E4EB]" />
          <span className="h-2 w-2 rounded-full bg-[#E4E4EB]" />
        </div>
        <div className="mx-3 flex min-w-0 flex-1 items-center gap-[7px] rounded-[10px] border border-[#E9EBF2] bg-[#F6F7FA] px-[10px] py-[6px]">
          <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#10B981]" />
          <span className="truncate text-[11.4px] font-medium text-[#3F3F46]">
            {url.replace(/^https?:\/\//, '')}
          </span>
        </div>
        <div
          className="hidden rounded-lg px-2 py-[4.5px] text-[10.5px] font-semibold sm:block"
          style={{
            backgroundColor: mixWithWhite(accent, 0.08),
            color: accent,
          }}
        >
          Desktop View
        </div>
        <ChromeActionButton
          title="Reload preview"
          onTap={() => setReloadTick((n) => n + 1)}
          icon={<RefreshCw size={14} />}
          className="ml-[6px]"
        />
        <ChromeActionButton
          title={`Open ${displayHost}`}
          accent={accent}
          onTap={() => openExternalUrl(url)}
          icon={<ArrowUpRight size={14} />}
          className="ml-[6px]"
        />
      </div>
      <div className="h-px w-full bg-[#E9EBF2]" />
      <div ref={containerRef} className="relative min-h-0 flex-1 overflow-hidden bg-white">
        {showPlaceholder && <WebViewLoadingPlaceholder host={displayHost} />}
        {webViewsMounted && (
          <iframe
            key={currentKey}
            src={url}
            title={displayHost}
            onLoad={() => setLoadedKey(currentKey)}
            loading="lazy"
            className="border-0 bg-white"
            style={{
              width: desktopVirtualWidth,
              height: virtualHeight,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          />
        )}
      </div>
    </div>
  );
};

interface ChromeActionButtonProps {
  icon: React.ReactNode;
  title: string;
  accent?: string;
  onTap: () => void;
  className?: string;
}

const ChromeActionButton: React.FC<ChromeActionButtonProps> = ({
  icon,
  title,
  accent,
  onTap,
  className = '',
}) => {
  const [hovered, setHovered] = useState(false);
  const activeColor = accent ?? '#1e1e1e';

  return (
    <button
      type="button"
      title={title}
      onClick={onTap}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg transition-all duration-150 ${className}`}
      style={{
        backgroundColor: hovered ? mixWithWhite(activeColor, 0.1) : '#F6F7FA',
        border: `1px solid ${hovered ? hexWithAlpha(activeColor, 0.35) : '#E9EBF2'}`,
        color: hovered ? activeColor : '#52525B',
      }}
    >
      {icon}
    </button>
  );
};

const WebViewLoadingPlaceholder: React.FC<{ host: string }> = ({ host }) => (
  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white p-[18px]">
    <div className="shimmer-box h-[18px] w-[120px] rounded-[9px]" />
    <div className="shimmer-box mt-[14px] h-[140px] w-full rounded-[14px]" />
    <div className="shimmer-box mt-3 h-[14px] w-[180px] rounded-[7px]" />
    <span className="mt-2 max-w-full truncate text-[11px] text-[#999999]">{host}</span>
  </div>
);
