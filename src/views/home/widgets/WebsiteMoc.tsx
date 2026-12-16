import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PortfolioConst, openExternalUrl } from '../../../core/constants/constants';
import { useViewport } from '../../../core/hooks/useViewport';
import { CustomContainer } from '../../../core/widgets/CustomContainer';
import { CustomWebView } from '../../../core/widgets/CustomWebView';

interface WebsiteMocProps {
  webUrl: string;
  title?: string;
  accent?: string;
  height?: number;
  containerHeight?: number;
  width?: number;
  virtualWidth?: number;
  onTap?: () => void;
}

export const WebsiteMoc: React.FC<WebsiteMocProps> = ({
  webUrl,
  title,
  accent = '#4F46E5',
  height = 600,
  containerHeight,
  width = 300,
  virtualWidth,
  onTap,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isOpenHovered, setIsOpenHovered] = useState(false);
  const { isDesktop } = useViewport();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [availableWidth, setAvailableWidth] = useState(width);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        setAvailableWidth(Math.max(120, entry.contentRect.width));
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const outerHeight = containerHeight ?? height;
  const displayTitle = title ?? 'Live Preview';

  // Scale phone mock cleanly by both available height and width so it never clips or overflows
  const availablePhoneHeight = Math.max(200, outerHeight - 66);
  const fitScale = Math.min(1, availablePhoneHeight / height, availableWidth / width);

  return (
    <CustomContainer
      enableIcon={false}
      className="flex flex-col"
      style={{
        height: outerHeight,
        overflow: 'clip',
        paddingLeft: isDesktop ? 14 : 12,
        paddingRight: isDesktop ? 14 : 12,
        paddingTop: 12,
        paddingBottom: 10,
      }}
    >
      <div className="flex items-center">
        <div className="flex min-w-0 flex-1 items-center gap-[7px] rounded-[20px] border border-[#E9EBF2] bg-white px-[10px] py-[6px]">
          <span className="h-[6.5px] w-[6.5px] shrink-0 rounded-full bg-[#10B981]" />
          <span className="truncate text-[11.4px] font-semibold text-[#1e1e1e]">
            {displayTitle}
          </span>
        </div>

        <button
          type="button"
          onClick={onTap ?? (() => openExternalUrl(webUrl))}
          onMouseEnter={() => setIsOpenHovered(true)}
          onMouseLeave={() => setIsOpenHovered(false)}
          aria-label={`Open ${displayTitle}`}
          className="ml-2 flex h-[30px] w-[30px] shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-150"
          style={{
            backgroundColor: isOpenHovered ? accent : '#FFFFFF',
            border: `1px solid ${isOpenHovered ? accent : '#E6E8F0'}`,
            color: isOpenHovered ? '#FFFFFF' : '#1e1e1e',
          }}
        >
          <ArrowUpRight size={15} />
        </button>
      </div>

      <div
        ref={stageRef}
        className="mt-2 flex min-h-0 flex-1 items-center justify-center"
        style={{ overflow: 'clip' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          className="transition-transform duration-200 ease-out"
          style={{
            transform: `scale(${
              fitScale * (isDesktop ? (isHovered ? 1.0 : 0.96) : 0.97)
            })`,
            transformOrigin: 'center center',
          }}
        >
          <CustomWebView
            height={height}
            width={width}
            url={webUrl}
            title={displayTitle}
            virtualWidth={virtualWidth}
          />
        </div>
      </div>
    </CustomContainer>
  );
};

export const MedizintekWebsite: React.FC<{ containerHeight?: number }> = ({
  containerHeight,
}) => (
  <WebsiteMoc
    title="MedizinTek"
    accent="#0284C7"
    webUrl={PortfolioConst.medizintekUrl}
    virtualWidth={412}
    containerHeight={containerHeight}
    width={300}
    height={600}
  />
);

export const WazbulkWebsite: React.FC<{ containerHeight?: number }> = ({
  containerHeight,
}) => (
  <WebsiteMoc
    title="WazBulk"
    accent="#059669"
    webUrl={PortfolioConst.wazbulkUrl}
    virtualWidth={390}
    containerHeight={containerHeight}
    width={300}
    height={600}
  />
);

export const VijayajalakamWebsite: React.FC<{ containerHeight?: number }> = ({
  containerHeight,
}) => (
  <WebsiteMoc
    title="Vijayajalakam Admin"
    accent="#4F46E5"
    webUrl={PortfolioConst.vijayajalakamAdminUrl}
    virtualWidth={390}
    containerHeight={containerHeight}
    width={300}
    height={600}
  />
);

export const ShazvajewelsWebsite: React.FC<{ containerHeight?: number }> = ({
  containerHeight,
}) => (
  <WebsiteMoc
    title="Shazva Jewels"
    accent="#D97706"
    webUrl={PortfolioConst.shazvajewelsUrl}
    virtualWidth={412}
    containerHeight={containerHeight}
    width={300}
    height={600}
  />
);

export const UdayakascWebsite: React.FC = () => {
  const { isDesktop } = useViewport();
  return <MedizintekWebsite containerHeight={isDesktop ? 665 : 600} />;
};
