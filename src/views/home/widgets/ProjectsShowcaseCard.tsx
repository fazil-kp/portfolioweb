import React, { useState } from 'react';
import {
  ArrowUpRight,
  Gem,
  HeartPulse,
  MessageSquare,
  Server,
  Sparkles,
} from 'lucide-react';
import {
  PortfolioConst,
  hexWithAlpha,
  mixWithWhite,
  openExternalUrl,
} from '../../../core/constants/constants';
import { WhatsAppLauncher } from '../../../core/helpers/whatsappHelper';
import { useViewport } from '../../../core/hooks/useViewport';
import { CustomContainer } from '../../../core/widgets/CustomContainer';
import { CustomWebView, LiveBrowserWebView } from '../../../core/widgets/CustomWebView';
import { FlutterLogo } from '../../../core/widgets/FlutterLogo';

type ProjectCategoryKey = 'all' | 'fullStack' | 'flutter' | 'openSource';

const projectCategories: { key: ProjectCategoryKey; label: string; accent: string }[] = [
  { key: 'all', label: 'All Projects', accent: '#4F46E5' },
  { key: 'fullStack', label: 'Full-Stack & Web', accent: '#7C3AED' },
  { key: 'flutter', label: 'Flutter & Mobile', accent: '#0284C7' },
  { key: 'openSource', label: 'Open Source', accent: '#059669' },
];

interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  statusTag: string;
  highlightBadge?: string;
  description: string;
  footerNote: string;
  ctaLabel: string;
  url: string | null;
  phoneVirtualWidth?: number;
  supportsLivePreview?: boolean;
  accent: string;
  categories: ProjectCategoryKey[];
  stack: string[];
  assetLogo?: string;
  icon?: React.ReactNode;
  useFlutterLogo?: boolean;
}

const portfolioProjects: PortfolioProject[] = [
  {
    id: 'medizintek',
    title: 'MedizinTek',
    subtitle: 'Healthcare Tech Platform',
    statusTag: 'Live',
    description:
      'Fast, modern healthcare platform built for effortless clinical discovery and smooth mobile-to-desktop UX.',
    footerNote: 'Healthcare · Responsive Web',
    ctaLabel: 'Visit Site',
    url: PortfolioConst.medizintekUrl,
    phoneVirtualWidth: 412,
    supportsLivePreview: true,
    accent: '#0284C7',
    categories: ['fullStack'],
    stack: ['React.js', 'Node.js', 'REST APIs', 'Responsive UI'],
    icon: <HeartPulse size={18} />,
  },
  {
    id: 'wazbulk',
    title: 'WazBulk',
    subtitle: 'Free WhatsApp Bulk Sender · Zero API Cost',
    statusTag: '100% FREE',
    highlightBadge: '100% Free · No Official WhatsApp API Needed',
    description:
      'Send bulk WhatsApp messages completely FREE — without any paid official WhatsApp API. Link via QR and launch campaigns in seconds.',
    footerNote: 'Zero API Fees · Instant Campaigns',
    ctaLabel: 'Launch App',
    url: PortfolioConst.wazbulkUrl,
    phoneVirtualWidth: 390,
    supportsLivePreview: true,
    accent: '#059669',
    categories: ['fullStack'],
    stack: ['100% Free', 'Zero Official API', 'MERN', 'WhatsApp QR'],
    icon: <MessageSquare size={18} />,
  },
  {
    id: 'vijayajalakam',
    title: 'Vijayajalakam Admin',
    subtitle: 'Operations Console · FDE',
    statusTag: 'Production',
    description:
      'All-in-one admin ecosystem powering daily workflows, live data control, and seamless multi-platform operations.',
    footerNote: 'End-to-End · Full-Stack',
    ctaLabel: 'Open Admin',
    url: PortfolioConst.vijayajalakamAdminUrl,
    phoneVirtualWidth: 390,
    supportsLivePreview: true,
    accent: '#4F46E5',
    categories: ['fullStack', 'flutter'],
    stack: ['Flutter', 'React.js', 'Node.js', 'MongoDB', '.NET'],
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
    ctaLabel: 'Visit Store',
    url: PortfolioConst.shazvajewelsUrl,
    phoneVirtualWidth: 412,
    supportsLivePreview: true,
    accent: '#D97706',
    categories: ['fullStack'],
    stack: ['React.js', 'Node.js', 'MongoDB', 'E-Commerce'],
    icon: <Gem size={18} />,
  },
  {
    id: 'mern_dotnet_suite',
    title: 'MERN & .NET Enterprise APIs',
    subtitle: 'Backend Architecture & Dashboards',
    statusTag: 'Full-Stack',
    description:
      'High-speed REST APIs and real-time dashboards powered by ASP.NET Core, SQL Server, MongoDB, and Socket.io.',
    footerNote: 'SQL & NoSQL · Auth',
    ctaLabel: 'Discuss Build',
    url: null,
    accent: '#7C3AED',
    categories: ['fullStack'],
    stack: ['C#', '.NET Core', 'SQL Server', 'MongoDB', 'React.js'],
    icon: <Server size={18} />,
  },
  {
    id: 'screl_apps',
    title: 'SCREL Production Mobile Apps',
    subtitle: 'SCREL INFO PVT LTD · 3+ Yrs',
    statusTag: 'Shipped',
    description:
      'Production Flutter apps shipped with Riverpod, Clean Architecture, AES-256 security, and instant Shorebird OTA updates.',
    footerNote: 'iOS · Android · OTA',
    ctaLabel: 'Discuss Build',
    url: null,
    accent: '#0284C7',
    categories: ['flutter'],
    stack: ['Flutter', 'Dart', 'Riverpod', 'Shorebird', 'AES-256'],
    assetLogo: '/assets/experience/screl.png',
  },
  {
    id: 'flutter_core_168365',
    title: 'Flutter Core · Issue #168365',
    subtitle: 'flutter/flutter · Core Proposal',
    statusTag: 'Accepted',
    description:
      'Official Flutter feature proposal accepted by the Flutter team to eliminate nested ternary clutter in layouts.',
    footerNote: 'Open Source Core',
    ctaLabel: 'View Issue',
    url: PortfolioConst.flutterIssueUrl,
    accent: '#0F766E',
    categories: ['openSource', 'flutter'],
    stack: ['Flutter SDK', 'Dart', 'Widget Tree'],
    useFlutterLogo: true,
  },
  {
    id: 'smart_popup',
    title: 'smart_popup',
    subtitle: 'Flutter Package · Overlays',
    statusTag: 'pub.dev',
    description:
      'Clean, declarative popups and anchored overlays for Flutter with silky zero-jank animations.',
    footerNote: 'Verified Publisher',
    ctaLabel: 'pub.dev',
    url: 'https://pub.dev/packages/smart_popup',
    accent: '#027DFD',
    categories: ['openSource', 'flutter'],
    stack: ['Dart', 'Flutter', 'Overlays'],
    assetLogo: '/assets/icons/dart.png',
  },
  {
    id: 'free_scroll',
    title: 'free_scroll',
    subtitle: 'Flutter Package · 2D Scrolling',
    statusTag: 'pub.dev',
    description:
      'Smooth bidirectional scrolling canvas built for interactive boards, diagrams, and custom layouts.',
    footerNote: 'Verified Publisher',
    ctaLabel: 'pub.dev',
    url: 'https://pub.dev/packages/free_scroll',
    accent: '#027DFD',
    categories: ['openSource', 'flutter'],
    stack: ['Dart', 'Flutter', 'Gestures'],
    assetLogo: '/assets/icons/dart.png',
  },
  {
    id: 'atlas_picker',
    title: 'atlas_picker',
    subtitle: 'Flutter Package · Smart Picker',
    statusTag: 'pub.dev',
    description:
      'Sleek, customizable picker widget tuned for responsive mobile and web Flutter apps.',
    footerNote: 'Verified Publisher',
    ctaLabel: 'pub.dev',
    url: 'https://pub.dev/packages/atlas_picker',
    accent: '#027DFD',
    categories: ['openSource', 'flutter'],
    stack: ['Dart', 'Flutter', 'UI Kit'],
    assetLogo: '/assets/icons/dart.png',
  },
  {
    id: 'smart_accelerometer',
    title: 'smart_accelerometer',
    subtitle: 'Flutter Package · Motion Sensors',
    statusTag: 'pub.dev',
    description:
      'Lightweight, filtered accelerometer streams for building smooth motion-reactive Flutter UIs.',
    footerNote: 'Verified Publisher',
    ctaLabel: 'pub.dev',
    url: 'https://pub.dev/packages/smart_accelerometer',
    accent: '#027DFD',
    categories: ['openSource', 'flutter'],
    stack: ['Dart', 'Flutter', 'Sensors'],
    assetLogo: '/assets/icons/dart.png',
  },
];

export const ProjectsShowcaseCard: React.FC = () => {
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0);
  const [selectedPreviewIndex, setSelectedPreviewIndex] = useState(0);
  const { isMobile, width } = useViewport();

  const liveProjects = portfolioProjects.filter(
    (p) => p.supportsLivePreview && p.url !== null
  );
  const activeLiveProject =
    liveProjects[Math.min(selectedPreviewIndex, liveProjects.length - 1)];

  const selectedCategory = projectCategories[selectedCategoryIndex];
  const filteredProjects =
    selectedCategory.key === 'all'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.categories.includes(selectedCategory.key));

  const useSplitDesktop = !isMobile && width >= 960;

  return (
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
                ? 'Mobile WebView previews & shipped projects across Flutter, MERN & .NET.'
                : 'Desktop WebView previews & shipped projects across Flutter, MERN & .NET.'}
            </p>
          </div>
          <span className="ml-[10px] shrink-0 rounded-[20px] border border-[#E6E6EF] bg-white px-[10px] py-[5px] text-[11px] font-semibold text-[#52525B]">
            {filteredProjects.length} Projects
          </span>
        </div>

        {/* Inner White Surface */}
        <div className="mt-3 w-full overflow-hidden rounded-[18px] border border-[#ECECF2] bg-white">
          {/* Live Stage */}
          <div style={{ padding: isMobile ? 12 : 18 }}>
            {isMobile ? (
              <div className="flex flex-col gap-3">
                <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
                  {liveProjects.map((p, i) => (
                    <CompactLiveProjectChip
                      key={p.id}
                      project={p}
                      isSelected={i === selectedPreviewIndex}
                      onTap={() => setSelectedPreviewIndex(i)}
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
                      onTap={() => setSelectedPreviewIndex(i)}
                    />
                  ))}
                </div>
                <LiveBrowserWebView
                  url={activeLiveProject.url!}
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
                      onTap={() => setSelectedPreviewIndex(i)}
                    />
                  ))}
                </div>
                <div className="min-w-0 flex-[7]">
                  <LiveBrowserWebView
                    url={activeLiveProject.url!}
                    title={`${activeLiveProject.title} · ${activeLiveProject.subtitle}`}
                    accent={activeLiveProject.accent}
                    height={454}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="h-px w-full bg-[#F0F0F5]" />

          {/* Filter Bar */}
          <div
            className="flex items-center justify-between"
            style={{
              paddingLeft: isMobile ? 12 : 18,
              paddingRight: isMobile ? 12 : 18,
              paddingTop: isMobile ? 12 : 14,
            }}
          >
            <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
              {projectCategories.map((cat, i) => (
                <CategoryFilterChip
                  key={cat.key}
                  label={cat.label}
                  accent={cat.accent}
                  isSelected={i === selectedCategoryIndex}
                  onTap={() => setSelectedCategoryIndex(i)}
                />
              ))}
            </div>
            {!isMobile && (
              <span className="ml-3 shrink-0 text-[11.5px] font-medium text-[#71717A]">
                Showing {filteredProjects.length}
              </span>
            )}
          </div>

          {/* Bento Grid */}
          <div
            key={selectedCategory.key}
            className="animate-fade-in-up grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-[14px] xl:grid-cols-3"
            style={{ padding: isMobile ? 12 : 18 }}
          >
            {filteredProjects.map((project) => (
              <ProjectCardTile
                key={project.id}
                project={project}
                isPreviewing={activeLiveProject.id === project.id}
                onPreview={
                  project.supportsLivePreview
                    ? () => {
                        const idx = liveProjects.findIndex(
                          (p) => p.id === project.id
                        );
                        if (idx >= 0) setSelectedPreviewIndex(idx);
                      }
                    : undefined
                }
              />
            ))}
          </div>
        </div>
      </div>
    </CustomContainer>
  );
};

const HighlightCalloutPill: React.FC<{ label: string }> = ({ label }) => (
  <span
    className="inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-[3px] text-[10.2px] font-bold text-white shadow-xs"
    style={{
      background: 'linear-gradient(90deg, #059669 0%, #0D9488 100%)',
    }}
  >
    <Sparkles size={10.5} className="shrink-0 text-[#FDE68A]" />
    <span>{label}</span>
  </span>
);

const MobilePhonePreviewFrame: React.FC<{ project: PortfolioProject }> = ({
  project,
}) => {
  const [isOpenHovered, setIsOpenHovered] = useState(false);

  return (
    <div className="flex flex-col items-center rounded-[20px] border border-[#EEEEF3] bg-[#f7f7f9] px-3 pt-3 pb-[14px]">
      <div className="flex w-full items-center">
        <div className="flex min-w-0 flex-1 items-center gap-[7px] rounded-[20px] border border-[#E9EBF2] bg-white px-[10px] py-[6px]">
          <span className="h-[6.5px] w-[6.5px] shrink-0 rounded-full bg-[#10B981]" />
          <span className="truncate text-[11.4px] font-semibold text-[#1e1e1e]">
            {project.title}
          </span>
        </div>
        <button
          type="button"
          onClick={() => project.url && openExternalUrl(project.url)}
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
          url={project.url!}
          title={project.title}
          virtualWidth={project.phoneVirtualWidth}
        />
      </div>
    </div>
  );
};

const DesktopLiveProjectSelector: React.FC<{
  project: PortfolioProject;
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
          {project.highlightBadge ? (
            <span className="font-semibold text-[#059669]">
              {project.highlightBadge}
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
  project: PortfolioProject;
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
    <span
      className="h-[6.5px] w-[6.5px] rounded-full"
      style={{ backgroundColor: project.accent }}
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

const CategoryFilterChip: React.FC<{
  label: string;
  accent: string;
  isSelected: boolean;
  onTap: () => void;
}> = ({ label, accent, isSelected, onTap }) => {
  const [hovered, setHovered] = useState(false);

  const bg = isSelected
    ? mixWithWhite(accent, 0.1)
    : hovered
      ? '#F6F7FA'
      : '#FAFAFD';
  const border = isSelected ? hexWithAlpha(accent, 0.35) : '#ECECF2';

  return (
    <button
      type="button"
      onClick={onTap}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="shrink-0 cursor-pointer rounded-[20px] px-3 py-[7px] text-[11.8px] whitespace-nowrap transition-colors duration-150"
      style={{
        backgroundColor: bg,
        border: `1px solid ${border}`,
        color: isSelected ? accent : '#52525B',
        fontWeight: isSelected ? 700 : 600,
      }}
    >
      {label}
    </button>
  );
};

const ProjectBadgeIcon: React.FC<{ project: PortfolioProject }> = ({
  project,
}) => (
  <div
    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]"
    style={{
      backgroundColor: mixWithWhite(project.accent, 0.08),
      border: `1px solid ${hexWithAlpha(project.accent, 0.18)}`,
      color: project.accent,
    }}
  >
    {project.useFlutterLogo ? (
      <FlutterLogo size={18} />
    ) : project.icon ? (
      project.icon
    ) : (
      <img
        src={project.assetLogo ?? '/assets/icons/flutter.png'}
        alt={project.title}
        className="h-[22px] w-[22px] rounded-[5px] object-contain"
      />
    )}
  </div>
);

const ProjectCardTile: React.FC<{
  project: PortfolioProject;
  isPreviewing: boolean;
  onPreview?: () => void;
}> = ({ project, isPreviewing, onPreview }) => {
  const [hovered, setHovered] = useState(false);
  const { isMobile } = useViewport();

  const handleOpen = () => {
    if (project.url) {
      openExternalUrl(project.url);
    } else {
      WhatsAppLauncher.launch();
    }
  };

  const fillColor = isPreviewing
    ? mixWithWhite(project.accent, 0.05)
    : hovered
      ? mixWithWhite(project.accent, 0.035)
      : '#FAFAFD';
  const borderColor =
    hovered || isPreviewing
      ? hexWithAlpha(project.accent, 0.35)
      : '#ECECF2';

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onPreview ?? handleOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          (onPreview ?? handleOpen)();
        }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex h-full cursor-pointer flex-col rounded-[15px] transition-all duration-150"
      style={{
        padding: isMobile ? 13 : 15,
        backgroundColor: fillColor,
        border: `1px solid ${borderColor}`,
      }}
    >
      <div className="flex items-center">
        <ProjectBadgeIcon project={project} />
        <div className="ml-[10px] min-w-0 flex-1">
          <div className="truncate text-[13.6px] font-bold tracking-[-0.1px] text-[#1e1e1e]">
            {project.title}
          </div>
          <div className="mt-[2px] truncate text-[11px] font-medium text-[#71717A]">
            {project.subtitle}
          </div>
        </div>
        <span
          className="ml-[6px] shrink-0 rounded-[20px] px-2 py-[3.5px] text-[10.2px] font-semibold"
          style={{
            backgroundColor: project.highlightBadge
              ? '#ECFDF5'
              : mixWithWhite(project.accent, 0.09),
            color: project.highlightBadge ? '#047857' : project.accent,
            border: project.highlightBadge
              ? '1px solid #A7F3D0'
              : '1px solid transparent',
          }}
        >
          {project.statusTag}
        </span>
      </div>

      {project.highlightBadge && (
        <div className="mt-2.5">
          <HighlightCalloutPill label={project.highlightBadge} />
        </div>
      )}

      <p className="mt-[10px] line-clamp-3 text-[12.1px] leading-[1.48] text-[#52525B]">
        {project.description}
      </p>

      <div className="flex-1" />

      <div className="mt-3 flex flex-wrap gap-[6px]">
        {project.stack.map((tech) => {
          const isFreeTech =
            tech === '100% Free' || tech === 'Zero Official API';
          return (
            <span
              key={tech}
              className="rounded-[20px] px-[8.5px] py-1 text-[10.5px] font-semibold"
              style={{
                backgroundColor: isFreeTech ? '#ECFDF5' : '#FFFFFF',
                border: `1px solid ${isFreeTech ? '#6EE7B7' : '#ECECF2'}`,
                color: isFreeTech ? '#047857' : '#3F3F46',
              }}
            >
              {tech}
            </span>
          );
        })}
      </div>

      <div className="mt-3 h-px w-full bg-[#EEEEF3]" />

      <div className="mt-[10px] flex flex-wrap items-center justify-between gap-2">
        <span className="truncate text-[11px] font-medium text-[#71717A]">
          {project.footerNote}
        </span>

        <div className="flex items-center gap-[6px]">
          {onPreview && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPreview();
              }}
              className="cursor-pointer rounded-[20px] px-2 py-[4.5px] text-[10.4px] font-semibold transition-colors"
              style={{
                backgroundColor: isPreviewing
                  ? mixWithWhite(project.accent, 0.14)
                  : '#FFFFFF',
                border: `1px solid ${
                  isPreviewing
                    ? hexWithAlpha(project.accent, 0.4)
                    : '#E6E6EF'
                }`,
                color: isPreviewing ? project.accent : '#52525B',
              }}
            >
              {isPreviewing ? 'In WebView' : 'Preview'}
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleOpen();
            }}
            className="flex cursor-pointer items-center gap-1 rounded-[20px] px-[9px] py-[4.5px] text-[10.8px] font-semibold transition-colors"
            style={{
              backgroundColor: hovered
                ? project.accent
                : mixWithWhite(project.accent, 0.08),
              border: `1px solid ${hexWithAlpha(project.accent, 0.28)}`,
              color: hovered ? '#FFFFFF' : project.accent,
            }}
          >
            {project.ctaLabel}
            <ArrowUpRight size={11.5} />
          </button>
        </div>
      </div>
    </div>
  );
};
