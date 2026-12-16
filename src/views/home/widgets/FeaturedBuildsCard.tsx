import React, { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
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
import { useAppDispatch, useAppSelector } from '../../../core/store/hooks';
import { setSelectedPreviewIndex } from '../../../core/store/portfolioSlice';
import { CustomContainer } from '../../../core/widgets/CustomContainer';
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
  livePreviewIndex?: number;
  accent: string;
  categories: ProjectCategoryKey[];
  stack: string[];
  assetLogo?: string;
  icon?: React.ReactNode;
  useFlutterLogo?: boolean;
}

const portfolioProjects: PortfolioProject[] = [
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
    livePreviewIndex: 0,
    accent: '#059669',
    categories: ['fullStack'],
    stack: ['100% Free', 'Zero Official API', 'MERN', 'WhatsApp QR'],
    icon: <MessageSquare size={18} />,
  },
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
    livePreviewIndex: 1,
    accent: '#0284C7',
    categories: ['fullStack'],
    stack: ['React.js', 'Node.js', 'REST APIs', 'Responsive UI'],
    icon: <HeartPulse size={18} />,
  },
  {
    id: 'vijayajalakam',
    title: 'Vijayajalakam',
    subtitle: 'Multi-Tenant SaaS ERP Software',
    statusTag: 'ERP SaaS',
    highlightBadge: 'Full ERP · Multi-Tenant · POS · Accounts · HRM',
    description:
      'Full-scale multi-tenant ERP software with POS invoicing, stock ledger, chart of accounts, eSSL biometric HRM & payroll, and WhatsApp billing.',
    footerNote: 'Multi-Tenant · Full ERP',
    ctaLabel: 'Open ERP',
    url: PortfolioConst.vijayajalakamAdminUrl,
    livePreviewIndex: 2,
    accent: '#4F46E5',
    categories: ['fullStack', 'flutter'],
    stack: ['Multi-Tenant ERP', 'MERN + RTK', 'Flutter', 'Accounts & HRM'],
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
    livePreviewIndex: 3,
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

export const FeaturedBuildsCard: React.FC = () => {
  const dispatch = useAppDispatch();
  const selectedPreviewIndex = useAppSelector(
    (s) => s.portfolio.selectedPreviewIndex
  );
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const { isMobile, isDesktop } = useViewport();

  const selectedCategory = projectCategories[selectedCategoryIndex];
  const filteredProjects =
    selectedCategory.key === 'all'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.categories.includes(selectedCategory.key));

  const handleSelectPreview = (previewIdx: number) => {
    dispatch(setSelectedPreviewIndex(previewIdx));
    const el = document.getElementById('live-previews-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <CustomContainer enableIcon={false}>
      <div style={{ padding: isMobile ? 12 : 18 }}>
        <div className="flex items-center">
          <span className="min-w-0 flex-1 truncate text-[15px] font-bold tracking-[-0.2px] text-[#1e1e1e]">
            Selected Work &amp; Systems
          </span>
          <span className="ml-2 shrink-0 rounded-[20px] border border-[#E6E6EF] bg-white px-[9px] py-1 text-[11px] font-semibold text-[#52525B]">
            {filteredProjects.length} Projects
          </span>
          {isDesktop && filteredProjects.length > 2 && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="ml-1.5 flex shrink-0 cursor-pointer items-center gap-1 rounded-[20px] border border-[#E6E6EF] bg-white px-[9px] py-1 text-[11px] font-semibold text-[#1e1e1e] transition-colors hover:bg-[#F4F4F8]"
            >
              <span>{expanded ? 'Collapse' : 'View All'}</span>
              {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>
          )}
        </div>

        <div className="mt-3 w-full overflow-hidden rounded-[18px] border border-[#ECECF2] bg-white">
          {/* Filter Bar */}
          <div
            className="flex items-center justify-between"
            style={{
              paddingLeft: isMobile ? 12 : 16,
              paddingRight: isMobile ? 12 : 16,
              paddingTop: isMobile ? 12 : 14,
              paddingBottom: isMobile ? 12 : 14,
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

          <div className="h-px w-full bg-[#F0F0F5]" />

          {/* Project Cards Grid */}
          <div
            key={selectedCategory.key}
            className={`animate-fade-in-up grid grid-cols-1 gap-3 md:grid-cols-2 ${
              isDesktop && !expanded
                ? 'no-scrollbar max-h-[455px] overflow-x-hidden overflow-y-auto'
                : ''
            }`}
            style={{ padding: isMobile ? 12 : 16 }}
          >
            {filteredProjects.map((project) => (
              <ProjectCardTile
                key={project.id}
                project={project}
                isPreviewing={
                  project.livePreviewIndex !== undefined &&
                  project.livePreviewIndex === selectedPreviewIndex
                }
                onPreview={
                  project.livePreviewIndex !== undefined
                    ? () => handleSelectPreview(project.livePreviewIndex!)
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
      className="shrink-0 cursor-pointer rounded-[20px] px-3 py-[6.5px] text-[11.5px] whitespace-nowrap transition-colors duration-150"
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

const HighlightCalloutPill: React.FC<{
  label: string;
  accent?: string;
}> = ({ label, accent = '#059669' }) => {
  const gradient =
    accent === '#4F46E5'
      ? 'linear-gradient(90deg, #4F46E5 0%, #6D28D9 100%)'
      : 'linear-gradient(90deg, #059669 0%, #0D9488 100%)';
  return (
    <span
      className="inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-[3px] text-[10px] font-bold text-white shadow-xs"
      style={{ background: gradient }}
    >
      <Sparkles size={10} className="shrink-0 text-[#FDE68A]" />
      <span>{label}</span>
    </span>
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
        padding: isMobile ? 13 : 14,
        backgroundColor: fillColor,
        border: `1px solid ${borderColor}`,
      }}
    >
      <div className="flex items-center">
        <ProjectBadgeIcon project={project} />
        <div className="ml-[10px] min-w-0 flex-1">
          <div className="truncate text-[13.4px] font-bold tracking-[-0.1px] text-[#1e1e1e]">
            {project.title}
          </div>
          <div className="mt-[2px] truncate text-[10.8px] font-medium text-[#71717A]">
            {project.subtitle}
          </div>
        </div>
        <span
          className="ml-[6px] shrink-0 rounded-[20px] px-2 py-[3.5px] text-[10px] font-semibold"
          style={{
            backgroundColor: mixWithWhite(project.accent, 0.1),
            color: project.accent,
            border: project.highlightBadge
              ? `1px solid ${hexWithAlpha(project.accent, 0.32)}`
              : '1px solid transparent',
          }}
        >
          {project.statusTag}
        </span>
      </div>

      {project.highlightBadge && (
        <div className="mt-2.5">
          <HighlightCalloutPill
            label={project.highlightBadge}
            accent={project.accent}
          />
        </div>
      )}

      <p className="mt-[10px] line-clamp-3 text-[11.8px] leading-[1.45] text-[#52525B]">
        {project.description}
      </p>

      <div className="flex-1" />

      <div className="mt-3 flex flex-wrap gap-[5px]">
        {project.stack.map((tech) => {
          const isHighlightedTech =
            tech === '100% Free' ||
            tech === 'Zero Official API' ||
            tech === 'Multi-Tenant ERP';
          return (
            <span
              key={tech}
              className="rounded-[20px] px-2 py-[3.5px] text-[10.2px] font-semibold"
              style={{
                backgroundColor: isHighlightedTech
                  ? mixWithWhite(project.accent, 0.09)
                  : '#FFFFFF',
                border: `1px solid ${
                  isHighlightedTech
                    ? hexWithAlpha(project.accent, 0.35)
                    : '#ECECF2'
                }`,
                color: isHighlightedTech ? project.accent : '#3F3F46',
              }}
            >
              {tech}
            </span>
          );
        })}
      </div>

      <div className="mt-3 h-px w-full bg-[#EEEEF3]" />

      <div className="mt-[10px] flex flex-wrap items-center justify-between gap-2">
        <span className="truncate text-[10.8px] font-medium text-[#71717A]">
          {project.footerNote}
        </span>

        <div className="flex items-center gap-[5px]">
          {onPreview && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPreview();
              }}
              className="cursor-pointer rounded-[20px] px-2 py-[4px] text-[10.2px] font-semibold transition-colors"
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
            className="flex cursor-pointer items-center gap-1 rounded-[20px] px-[9px] py-[4px] text-[10.5px] font-semibold transition-colors"
            style={{
              backgroundColor: hovered
                ? project.accent
                : mixWithWhite(project.accent, 0.08),
              border: `1px solid ${hexWithAlpha(project.accent, 0.28)}`,
              color: hovered ? '#FFFFFF' : project.accent,
            }}
          >
            {project.ctaLabel}
            <ArrowUpRight size={11} />
          </button>
        </div>
      </div>
    </div>
  );
};
