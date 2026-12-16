import React, { useState } from 'react';
import { ArrowDown, Download, Loader2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../../core/store/hooks';
import { downloadResumeThunk } from '../../../core/store/portfolioSlice';
import { useViewport } from '../../../core/hooks/useViewport';
import { CustomContainer } from '../../../core/widgets/CustomContainer';

export const DownloadResume: React.FC = () => {
  const dispatch = useAppDispatch();
  const isDownloadingResume = useAppSelector(
    (s) => s.portfolio.isDownloadingResume
  );
  const { isDesktop, isMobile } = useViewport();
  const [isHovered, setIsHovered] = useState(false);

  const triggerDownload = () => {
    void dispatch(downloadResumeThunk());
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={triggerDownload}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') triggerDownload();
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full cursor-pointer text-left"
    >
      <CustomContainer
        enableIcon={true}
        iconColor="rgba(255, 255, 255, 0.75)"
        onIconTap={triggerDownload}
        icon={
          isDownloadingResume ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Download size={16} />
          )
        }
        className="overflow-hidden transition-colors duration-200"
        style={{
          height: isDesktop ? 300 : undefined,
          background:
            'linear-gradient(135deg, #14141B 0%, #1B1B26 50%, #111117 100%)',
          border: `1px solid ${
            isHovered ? 'rgba(99, 102, 241, 0.55)' : '#272733'
          }`,
        }}
      >
        {/* Radial Glow */}
        <div
          className="pointer-events-none absolute -top-[45px] -right-[35px] h-[160px] w-[160px] rounded-full transition-all duration-300"
          style={{
            background: `radial-gradient(circle, rgba(99, 102, 241, ${
              isHovered ? 0.28 : 0.16
            }) 0%, rgba(99, 102, 241, 0) 70%)`,
          }}
        />

        <div
          className="relative z-10 flex h-full flex-col justify-between"
          style={{ padding: isMobile ? 18 : 22 }}
        >
          {/* Top Badge */}
          <div
            className="inline-flex w-fit items-center gap-[6px] rounded-[20px] px-[10px] py-[5px]"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            <span className="h-[6px] w-[6px] rounded-full bg-[#34D399]" />
            <span className="text-[11px] font-semibold tracking-[0.4px] text-white/90">
              CV · PDF
            </span>
          </div>

          {/* Center Mini Resume Preview */}
          <div
            className={`flex items-center justify-center ${
              isDesktop ? 'flex-1' : 'h-[128px]'
            }`}
            style={{
              marginTop: isMobile ? 16 : 12,
              marginBottom: isMobile ? 16 : 12,
            }}
          >
            <MiniResumePreview isHovered={isHovered} />
          </div>

          {/* Bottom Title + Button */}
          <div className="flex items-end justify-between gap-[10px]">
            <div className="min-w-0 flex-1">
              <div
                className="truncate leading-[1.1] font-bold tracking-[-0.4px] text-white"
                style={{ fontSize: isMobile ? 22 : 24 }}
              >
                Resume
              </div>
              <div className="mt-[3px] truncate text-[12.5px] font-medium text-[#A1A1AA]">
                {isDownloadingResume ? 'Preparing PDF...' : 'Fazil KP · Updated CV'}
              </div>
            </div>

            <div
              className="flex shrink-0 items-center gap-[5px] rounded-[20px] px-3 py-[7px] transition-colors duration-200"
              style={{
                backgroundColor: isHovered ? '#EEF2FF' : '#FFFFFF',
              }}
            >
              {isDownloadingResume ? (
                <Loader2 size={12} className="animate-spin text-[#14141B]" />
              ) : (
                <ArrowDown size={13} className="text-[#14141B]" />
              )}
              <span className="text-[11.5px] font-bold text-[#14141B]">
                {isDownloadingResume ? 'Saving' : 'Get PDF'}
              </span>
            </div>
          </div>
        </div>
      </CustomContainer>
    </div>
  );
};

const MiniResumePreview: React.FC<{ isHovered: boolean }> = ({ isHovered }) => {
  return (
    <div
      className="w-full max-w-[240px] rounded-[14px] bg-white p-3 transition-all duration-200 ease-out"
      style={{
        transform: `scale(${isHovered ? 1.04 : 1}) translateY(${isHovered ? -3 : 0}px)`,
        boxShadow: isHovered
          ? '0 8px 22px rgba(0, 0, 0, 0.36)'
          : '0 8px 14px rgba(0, 0, 0, 0.24)',
      }}
    >
      <div className="flex items-center">
        <div
          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] text-[11px] font-bold text-white"
          style={{
            background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
          }}
        >
          F
        </div>
        <div className="ml-2 min-w-0 flex-1">
          <div className="text-[9.5px] font-extrabold tracking-[0.4px] text-[#141418]">
            FAZIL KP
          </div>
          <div className="truncate text-[8.5px] font-medium text-[#71717A]">
            Flutter & Software Engineer
          </div>
        </div>
        <span className="rounded-lg bg-[#EEF2FF] px-[6px] py-[2px] text-[8px] font-bold text-[#4F46E5]">
          3+ yrs
        </span>
      </div>

      <div className="my-2 h-px w-full bg-[#F1F1F5]" />

      <div className="h-[5px] w-[88%] rounded-[4px] bg-[#D4D4D8]" />
      <div className="mt-[5px] h-[5px] w-[68%] rounded-[4px] bg-[#E4E4E7]" />

      <div className="mt-2 flex flex-wrap gap-1">
        {['Flutter', 'Dart', 'Riverpod', 'AWS'].map((tag) => (
          <span
            key={tag}
            className="rounded-[6px] bg-[#F4F4F6] px-[6px] py-[2.5px] text-[8px] font-semibold text-[#3F3F46]"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};
