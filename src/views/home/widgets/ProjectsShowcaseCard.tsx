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
    subtitle: 'Free WhatsApp Bulk Sender',
    statusTag: '100% Free',
    highlightNote: 'No Official WhatsApp API Needed',
    description:
      'Send bulk WhatsApp messages completely free via QR without any paid official WhatsApp API.',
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
      'Fast, modern healthcare platform built for effortless clinical discovery and smooth responsive UX.',
    footerNote: 'Healthcare · Responsive Web',
    url: PortfolioConst.medizintekUrl,
    phoneVirtualWidth: 412,
    accent: '#0284C7',
    assetLogo: '/assets/icons/medizintek.png',
  },
  {
    id: 'vijayajalakam',
    title: 'Vijayajalakam',
    subtitle: 'Multi-Tenant SaaS ERP',
    statusTag: 'ERP SaaS',
    highlightNote: 'POS · Accounts · Stock · HRM',
    description:
      'Full multi-tenant ERP software with POS invoicing, inventory ledger, biometric HRM & WhatsApp billing.',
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
      'Elegant jewellery e-commerce crafted for rich product visuals, instant filtering, and mobile checkout.',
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

  const safeIndex = Math.min(selectedPreviewIndex, liveProjects.length - 1);
  const activeLiveProject = liveProjects[safeIndex];
  const isLargeScreen = !isMobile && width >= 960;

  return (
    <div id="live-previews-section" className="w-full">
      <CustomContainer enableIcon={false}>
        <div style={{ padding: isMobile ? 12 : 18 }}>
          {/* Section Header */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h2
                className="truncate font-bold tracking-[-0.2px] text-[#1e1e1e]"
                style={{ fontSize: isMobile ? 15 : 16 }}
              >
                Projects &amp; Live Previews
              </h2>
              <p
                className="mt-[3px] truncate text-[#71717A]"
                style={{ fontSize: isMobile ? 11.5 : 12.2 }}
              >
                {isMobile
                  ? 'Interactive Mobile WebView previews across shipped apps.'
                  : 'Interactive Desktop WebView previews across SaaS ERP, automation, healthcare & e-commerce.'}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="flex items-center gap-1.5 rounded-[20px] border border-[#E6E6EF] bg-white px-[10px] py-[5px] text-[11px] font-semibold text-[#52525B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                {liveProjects.length} Live Apps
              </span>
              {!isMobile && (
                <button
                  type="button"
                  onClick={() => openExternalUrl(activeLiveProject.url)}
                  className="flex cursor-pointer items-center gap-1 rounded-[20px] px-[11px] py-[5px] text-[11px] font-semibold transition-colors duration-150"
                  style={{
                    backgroundColor: mixWithWhite(activeLiveProject.accent, 0.09),
                    border: `1px solid ${hexWithAlpha(activeLiveProject.accent, 0.28)}`,
                    color: activeLiveProject.accent,
                  }}
                >
                  <span>Open {activeLiveProject.title}</span>
                  <ArrowUpRight size={12} />
                </button>
              )}
            </div>
          </div>

          {/* Inner White Surface — Column-Wise Structured Layout */}
          <div className="mt-3 w-full overflow-hidden rounded-[18px] border border-[#ECECF2] bg-white">
            <div
              className="flex flex-col gap-3.5"
              style={{ padding: isMobile ? 12 : 16 }}
            >
              {/* Row 1: Structured Project Selector Grid */}
              {isMobile ? (
                <div className="grid grid-cols-2 gap-2">
                  {liveProjects.map((p, i) => (
                    <CompactLiveProjectTile
                      key={p.id}
                      project={p}
                      isSelected={i === safeIndex}
                      onTap={() => dispatch(setSelectedPreviewIndex(i))}
                    />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5 min-[960px]:grid-cols-4">
                  {liveProjects.map((p, i) => (
                    <ColumnProjectSelectorCard
                      key={p.id}
                      project={p}
                      isSelected={i === safeIndex}
                      onTap={() => dispatch(setSelectedPreviewIndex(i))}
                    />
                  ))}
                </div>
              )}

              {/* Row 2: Active Project Preview Stage */}
              {isMobile ? (
                <MobilePhonePreviewFrame project={activeLiveProject} />
              ) : (
                <div className="flex flex-col gap-2.5">
                  {/* Subtle Active App Context Bar */}
                  <div
                    className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] px-3 py-2"
                    style={{
                      backgroundColor: mixWithWhite(activeLiveProject.accent, 0.045),
                      border: `1px solid ${hexWithAlpha(activeLiveProject.accent, 0.2)}`,
                    }}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <img
                        src={activeLiveProject.assetLogo}
                        alt={activeLiveProject.title}
                        className="h-4 w-4 shrink-0 rounded-[4px] object-contain"
                      />
                      <span className="truncate text-[12px] font-bold text-[#1e1e1e]">
                        {activeLiveProject.title}
                      </span>
                      <span className="hidden text-[#CBD5E1] sm:inline">•</span>
                      <span className="hidden truncate text-[11.5px] text-[#52525B] sm:inline">
                        {activeLiveProject.description}
                      </span>
                    </div>
                    <span
                      className="shrink-0 rounded-full px-2 py-[2px] text-[10px] font-semibold"
                      style={{
                        backgroundColor: '#FFFFFF',
                        border: `1px solid ${hexWithAlpha(activeLiveProject.accent, 0.25)}`,
                        color: activeLiveProject.accent,
                      }}
                    >
                      {activeLiveProject.highlightNote ?? activeLiveProject.footerNote}
                    </span>
                  </div>

                  {/* Full-Width Desktop WebView */}
                  <LiveBrowserWebView
                    url={activeLiveProject.url}
                    title={`${activeLiveProject.title} · ${activeLiveProject.subtitle}`}
                    accent={activeLiveProject.accent}
                    height={isLargeScreen ? 680 : 520}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </CustomContainer>
    </div>
  );
};

const ColumnProjectSelectorCard: React.FC<{
  project: LivePreviewProject;
  isSelected: boolean;
  onTap: () => void;
}> = ({ project, isSelected, onTap }) => {
  const [hovered, setHovered] = useState(false);

  const bg = isSelected
    ? mixWithWhite(project.accent, 0.1)
    : hovered
      ? mixWithWhite(project.accent, 0.075)
      : mixWithWhite(project.accent, 0.045);
  const borderColor = isSelected
    ? hexWithAlpha(project.accent, 0.45)
    : hovered
      ? hexWithAlpha(project.accent, 0.32)
      : hexWithAlpha(project.accent, 0.16);

  return (
    <button
      type="button"
      onClick={onTap}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex h-full w-full cursor-pointer flex-col rounded-[14px] p-3.5 text-left transition-all duration-150"
      style={{
        backgroundColor: bg,
        border: `1px solid ${borderColor}`,
        boxShadow: isSelected
          ? `0 4px 14px ${hexWithAlpha(project.accent, 0.1)}`
          : hovered
            ? `0 3px 10px ${hexWithAlpha(project.accent, 0.06)}`
            : 'none',
      }}
    >
      {/* Icon + Title + Pill */}
      <div className="flex items-center gap-2.5">
        <ProjectBadgeIcon project={project} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1.5">
            <span className="truncate text-[13px] font-bold text-[#1e1e1e]">
              {project.title}
            </span>
            <span
              className="shrink-0 rounded-full px-[7px] py-[2px] text-[9.5px] font-semibold"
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
          <div className="mt-[2px] truncate text-[10.8px] font-medium text-[#71717A]">
            {project.subtitle}
          </div>
        </div>
      </div>

      {/* Highlight / Footer Tag */}
      <div
        className="mt-2.5 flex items-center gap-1.5 pt-2"
        style={{ borderTop: `1px solid ${hexWithAlpha(project.accent, 0.14)}` }}
      >
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: project.accent }}
        />
        <span
          className="truncate text-[10.5px] font-semibold"
          style={{ color: isSelected || project.highlightNote ? project.accent : '#52525B' }}
        >
          {project.highlightNote ?? project.footerNote}
        </span>
      </div>
    </button>
  );
};

const MobilePhonePreviewFrame: React.FC<{ project: LivePreviewProject }> = ({
  project,
}) => {
  const [isOpenHovered, setIsOpenHovered] = useState(false);

  return (
    <div className="flex flex-col items-center rounded-[18px] border border-[#EEEEF3] bg-[#f7f7f9] px-3 pt-3 pb-[14px]">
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

const CompactLiveProjectTile: React.FC<{
  project: LivePreviewProject;
  isSelected: boolean;
  onTap: () => void;
}> = ({ project, isSelected, onTap }) => (
  <button
    type="button"
    onClick={onTap}
    className="flex w-full cursor-pointer items-center gap-2 rounded-[12px] px-2.5 py-2 text-left transition-colors duration-150"
    style={{
      backgroundColor: isSelected
        ? mixWithWhite(project.accent, 0.1)
        : mixWithWhite(project.accent, 0.045),
      border: `1px solid ${
        isSelected
          ? hexWithAlpha(project.accent, 0.45)
          : hexWithAlpha(project.accent, 0.16)
      }`,
    }}
  >
    <img
      src={project.assetLogo}
      alt=""
      className="h-5 w-5 shrink-0 rounded-[5px] object-contain"
    />
    <div className="min-w-0 flex-1">
      <div
        className="truncate text-[11.6px]"
        style={{
          color: isSelected ? project.accent : '#1e1e1e',
          fontWeight: isSelected ? 700 : 600,
        }}
      >
        {project.title}
      </div>
      <div className="truncate text-[9.5px] font-medium text-[#71717A]">
        {isSelected ? 'Viewing' : project.statusTag}
      </div>
    </div>
  </button>
);

const ProjectBadgeIcon: React.FC<{ project: LivePreviewProject }> = ({
  project,
}) => (
  <div
    className="flex h-[34px] w-[34px] shrink-0 items-center justify-center overflow-hidden rounded-[9px] bg-white"
    style={{
      border: `1px solid ${hexWithAlpha(project.accent, 0.22)}`,
    }}
  >
    <img
      src={project.assetLogo}
      alt={project.title}
      className="h-[22px] w-[22px] rounded-[5px] object-contain"
    />
  </div>
);
