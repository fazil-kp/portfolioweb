import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PortfolioConst,
  hexWithAlpha,
  mixWithWhite,
  openExternalUrl,
} from '../../../core/constants/constants';
import { useViewport } from '../../../core/hooks/useViewport';
import { useAppDispatch, useAppSelector } from '../../../core/store/hooks';
import { setSelectedPreviewIndex } from '../../../core/store/portfolioSlice';
import { CustomContainer } from '../../../core/widgets/CustomContainer';
import { CustomWebView, LiveBrowserWebView } from '../../../core/widgets/CustomWebView';

interface LivePreviewProject {
  id: string;
  title: string;
  subtitle: string;
  statusTag: string;
  highlightNote?: string;
  description: string;
  footerNote: string;
  url: string;
  phoneVirtualWidth: number;
  accent: string;
  assetLogo: string;
}

const liveProjects: LivePreviewProject[] = [
  {
    id: 'wazbulk',
    title: 'WazBulk',
    subtitle: 'Free WhatsApp Bulk Sender · Zero API Cost',
    statusTag: '100% FREE',
    highlightNote: '100% Free · No Official WhatsApp API Needed',
    description:
      'Send bulk WhatsApp messages completely FREE — without any paid official WhatsApp API. Link via QR and launch campaigns in seconds.',
    footerNote: 'Zero API Fees · Instant Campaigns',
    url: PortfolioConst.wazbulkUrl,
    phoneVirtualWidth: 390,
    accent: '#059669',
    assetLogo: '/assets/icons/wazbulk.png',
  },
  {
    id: 'medizintek',
    title: 'MedizinTek',
    subtitle: 'Healthcare Tech Platform',
    statusTag: 'Live',
    description:
      'Fast, modern healthcare platform built for effortless clinical discovery and smooth mobile-to-desktop UX.',
    footerNote: 'Healthcare · Responsive Web',
    url: PortfolioConst.medizintekUrl,
    phoneVirtualWidth: 412,
    accent: '#0284C7',
    assetLogo: '/assets/icons/medizintek.png',
  },
  {
    id: 'vijayajalakam',
    title: 'Vijayajalakam',
    subtitle: 'Full Multi-Tenant SaaS ERP Software',
    statusTag: 'ERP SaaS',
    highlightNote: 'Full ERP · Multi-Tenant · POS · Accounting · HRM',
    description:
      'Complete multi-tenant ERP software with POS invoicing, inventory ledger, chart of accounts, biometric HRM & payroll, and WhatsApp automation.',
    footerNote: 'Multi-Tenant · Full ERP',
    url: PortfolioConst.vijayajalakamAdminUrl,
    phoneVirtualWidth: 390,
    accent: '#4F46E5',
    assetLogo: '/assets/experience/vijayajalakam.png',
  },
  {
    id: 'shazvajewels',
    title: 'Shazva Jewels',
    subtitle: 'Luxury Jewellery Storefront',
    statusTag: 'Live',
    description:
      'Elegant jewellery storefront crafted for rich product visuals, instant filtering, and smooth mobile checkout.',
    footerNote: 'E-Commerce · Mobile First',
    url: PortfolioConst.shazvajewelsUrl,
    phoneVirtualWidth: 412,
    accent: '#D97706',
    assetLogo: '/assets/icons/shazvajewels.png',
  },
];

export const ProjectsShowcaseCard: React.FC = () => {
  const dispatch = useAppDispatch();
  const selectedPreviewIndex = useAppSelector(
    (s) => s.portfolio.selectedPreviewIndex
  );
  const { isMobile, width } = useViewport();

  const activeLiveProject =
    liveProjects[Math.min(selectedPreviewIndex, liveProjects.length - 1)];

  const useSplitDesktop = !isMobile && width >= 960;

  return (
    <div id="live-previews-section" className="w-full">
      <CustomContainer enableIcon={false}>
        <div style={{ padding: isMobile ? 12 : 18 }}>
          {/* Header */}
          <div className="flex items-center">
            <div className="min-w-0 flex-1">
              <h2
                className="truncate font-bold tracking-[-0.2px] text-[#1e1e1e]"
                style={{ fontSize: isMobile ? 15 : 16 }}
              >
                Projects &amp; Live Previews
              </h2>
              <p
                className="mt-[3px] line-clamp-2 text-[#71717A]"
                style={{ fontSize: isMobile ? 11.5 : 12.2 }}
              >
                {isMobile
                  ? 'Mobile WebView previews across Flutter, MERN & .NET.'
                  : 'Desktop WebView previews across Flutter, MERN & .NET.'}
              </p>
            </div>
            <span className="ml-[10px] shrink-0 rounded-[20px] border border-[#E6E6EF] bg-white px-[10px] py-[5px] text-[11px] font-semibold text-[#52525B]">
              {liveProjects.length} Live Apps
            </span>
          </div>

          {/* Inner White Surface */}
          <div className="mt-3 w-full overflow-hidden rounded-[18px] border border-[#ECECF2] bg-white">
            <div style={{ padding: isMobile ? 12 : 18 }}>
              {isMobile ? (
                <div className="flex flex-col gap-3">
                  <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
                    {liveProjects.map((p, i) => (
                      <CompactLiveProjectChip
                        key={p.id}
                        project={p}
                        isSelected={i === selectedPreviewIndex}
                        onTap={() => dispatch(setSelectedPreviewIndex(i))}
                      />
                    ))}
                  </div>
                  <MobilePhonePreviewFrame project={activeLiveProject} />
                </div>
              ) : !useSplitDesktop ? (
                <div className="flex flex-col gap-3">
                  <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
                    {liveProjects.map((p, i) => (
                      <CompactLiveProjectChip
                        key={p.id}
                        project={p}
                        isSelected={i === selectedPreviewIndex}
                        onTap={() => dispatch(setSelectedPreviewIndex(i))}
                      />
                    ))}
                  </div>
                  <LiveBrowserWebView
                    url={activeLiveProject.url}
                    title={`${activeLiveProject.title} · ${activeLiveProject.subtitle}`}
                    accent={activeLiveProject.accent}
                    height={430}
                  />
                </div>
              ) : (
                <div className="flex items-start gap-4">
                  <div className="flex min-w-0 flex-[4] flex-col gap-[10px]">
                    {liveProjects.map((p, i) => (
                      <DesktopLiveProjectSelector
                        key={p.id}
                        project={p}
                        isSelected={i === selectedPreviewIndex}
                        onTap={() => dispatch(setSelectedPreviewIndex(i))}
                      />
                    ))}
                  </div>
                  <div className="min-w-0 flex-[7]">
                    <LiveBrowserWebView
                      url={activeLiveProject.url}
                      title={`${activeLiveProject.title} · ${activeLiveProject.subtitle}`}
                      accent={activeLiveProject.accent}
                      height={454}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </CustomContainer>
    </div>
  );
};

const MobilePhonePreviewFrame: React.FC<{ project: LivePreviewProject }> = ({
  project,
}) => {
  const [isOpenHovered, setIsOpenHovered] = useState(false);

  return (
    <div className="flex flex-col items-center rounded-[20px] border border-[#EEEEF3] bg-[#f7f7f9] px-3 pt-3 pb-[14px]">
      <div className="flex w-full items-center">
        <div className="flex min-w-0 flex-1 items-center gap-[7px] rounded-[20px] border border-[#E9EBF2] bg-white px-[10px] py-[6px]">
          <img
            src={project.assetLogo}
            alt={project.title}
            className="h-4 w-4 shrink-0 rounded-full object-contain"
          />
          <span className="truncate text-[11.4px] font-semibold text-[#1e1e1e]">
            {project.title}
          </span>
        </div>
        <button
          type="button"
          onClick={() => openExternalUrl(project.url)}
          onMouseEnter={() => setIsOpenHovered(true)}
          onMouseLeave={() => setIsOpenHovered(false)}
          aria-label={`Open ${project.title}`}
          className="ml-2 flex h-[30px] w-[30px] shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-150"
          style={{
            backgroundColor: isOpenHovered ? project.accent : '#FFFFFF',
            border: `1px solid ${isOpenHovered ? project.accent : '#E6E8F0'}`,
            color: isOpenHovered ? '#FFFFFF' : '#1e1e1e',
          }}
        >
          <ArrowUpRight size={14} />
        </button>
      </div>
      <div className="mt-[10px] flex justify-center">
        <CustomWebView
          height={520}
          width={260}
          url={project.url}
          title={project.title}
          virtualWidth={project.phoneVirtualWidth}
        />
      </div>
    </div>
  );
};

const DesktopLiveProjectSelector: React.FC<{
  project: LivePreviewProject;
  isSelected: boolean;
  onTap: () => void;
}> = ({ project, isSelected, onTap }) => {
  const [hovered, setHovered] = useState(false);

  const bg = isSelected
    ? mixWithWhite(project.accent, 0.065)
    : hovered
      ? '#F9FAFC'
      : '#FAFAFD';
  const borderColor = isSelected
    ? hexWithAlpha(project.accent, 0.42)
    : hovered
      ? '#DCDFE8'
      : '#ECECF2';

  return (
    <button
      type="button"
      onClick={onTap}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex w-full cursor-pointer items-center rounded-[14px] px-[13px] py-[11px] text-left transition-all duration-150"
      style={{
        backgroundColor: bg,
        border: `1px solid ${borderColor}`,
      }}
    >
      <ProjectBadgeIcon project={project} />
      <div className="ml-[11px] min-w-0 flex-1">
        <div className="flex items-center gap-[6px]">
          <span className="min-w-0 flex-1 truncate text-[13.2px] font-bold text-[#1e1e1e]">
            {project.title}
          </span>
          <span
            className="shrink-0 rounded-[20px] px-[7px] py-[2.5px] text-[9.8px] font-semibold"
            style={{
              backgroundColor: isSelected
                ? project.accent
                : mixWithWhite(project.accent, 0.1),
              color: isSelected ? '#FFFFFF' : project.accent,
            }}
          >
            {isSelected ? 'Viewing' : project.statusTag}
          </span>
        </div>
        <div
          className="mt-[3px] truncate text-[11.2px] font-medium"
          style={{ color: isSelected ? project.accent : '#71717A' }}
        >
          {project.highlightNote ? (
            <span className="font-semibold" style={{ color: project.accent }}>
              {project.highlightNote}
            </span>
          ) : (
            project.footerNote
          )}
        </div>
        <p className="mt-1 line-clamp-2 text-[11.2px] leading-[1.35] text-[#52525B]">
          {project.description}
        </p>
      </div>
    </button>
  );
};

const CompactLiveProjectChip: React.FC<{
  project: LivePreviewProject;
  isSelected: boolean;
  onTap: () => void;
}> = ({ project, isSelected, onTap }) => (
  <button
    type="button"
    onClick={onTap}
    className="flex shrink-0 cursor-pointer items-center gap-[7px] rounded-[12px] px-[11px] py-[7px] transition-colors duration-150"
    style={{
      backgroundColor: isSelected
        ? mixWithWhite(project.accent, 0.1)
        : '#FAFAFD',
      border: `1px solid ${
        isSelected ? hexWithAlpha(project.accent, 0.45) : '#ECECF2'
      }`,
    }}
  >
    <img
      src={project.assetLogo}
      alt=""
      className="h-[14px] w-[14px] rounded-[3px] object-contain"
    />
    <span
      className="text-[11.8px] whitespace-nowrap"
      style={{
        color: isSelected ? project.accent : '#1e1e1e',
        fontWeight: isSelected ? 700 : 600,
      }}
    >
      {project.title}
    </span>
  </button>
);

const ProjectBadgeIcon: React.FC<{ project: LivePreviewProject }> = ({
  project,
}) => (
  <div
    className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-white"
    style={{
      border: `1px solid ${hexWithAlpha(project.accent, 0.22)}`,
    }}
  >
    <img
      src={project.assetLogo}
      alt={project.title}
      className="h-[24px] w-[24px] rounded-[6px] object-contain"
    />
  </div>
);
