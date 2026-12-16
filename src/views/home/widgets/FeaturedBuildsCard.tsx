import React, { useState } from 'react';
import { ArrowUpRight, Eye } from 'lucide-react';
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

type ProjectCategoryKey = 'fullStack' | 'flutter' | 'openSource';

const projectCategories: { key: ProjectCategoryKey; label: string; accent: string }[] = [
  { key: 'fullStack', label: 'Full-Stack & Web', accent: '#7C3AED' },
  { key: 'flutter', label: 'Flutter & Mobile', accent: '#0284C7' },
  { key: 'openSource', label: 'Open Source', accent: '#059669' },
];

interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  statusTag: string;
  highlightNote?: string;
  description: string;
  ctaLabel: string;
  url: string | null;
  livePreviewIndex?: number;
  accent: string;
  categories: ProjectCategoryKey[];
  stack: string[];
  assetLogo?: string;
  useFlutterLogo?: boolean;
}

const portfolioProjects: PortfolioProject[] = [
  {
    id: 'wazbulk',
    title: 'WazBulk',
    subtitle: 'Bulk WhatsApp · Zero API Cost',
    statusTag: '100% Free',
    highlightNote: 'No Official WhatsApp API Needed',
    description:
      'Send bulk WhatsApp messages completely free via QR without any paid official WhatsApp API.',
    ctaLabel: 'Open',
    url: PortfolioConst.wazbulkUrl,
    livePreviewIndex: 0,
    accent: '#059669',
    categories: ['fullStack'],
    stack: ['100% Free', 'Zero API'],
    assetLogo: '/assets/icons/wazbulk.png',
  },
  {
    id: 'medizintek',
    title: 'MedizinTek',
    subtitle: 'Healthcare Tech Platform',
    statusTag: 'Live',
    description:
      'Modern healthcare web platform built for fast clinical discovery and seamless mobile-to-desktop UX.',
    ctaLabel: 'Visit',
    url: PortfolioConst.medizintekUrl,
    livePreviewIndex: 1,
    accent: '#0284C7',
    categories: ['fullStack'],
    stack: ['React.js', 'Node.js'],
    assetLogo: '/assets/icons/medizintek.png',
  },
  {
    id: 'vijayajalakam',
    title: 'Vijayajalakam',
    subtitle: 'Multi-Tenant SaaS ERP',
    statusTag: 'ERP SaaS',
    highlightNote: 'POS · Accounts · Stock · HRM',
    description:
      'Full ERP software with POS invoicing, inventory ledger, accounting, biometric HRM & WhatsApp billing.',
    ctaLabel: 'Open',
    url: PortfolioConst.vijayajalakamAdminUrl,
    livePreviewIndex: 2,
    accent: '#4F46E5',
    categories: ['fullStack', 'flutter'],
    stack: ['Multi-Tenant ERP', 'MERN'],
    assetLogo: '/assets/experience/vijayajalakam.png',
  },
  {
    id: 'shazvajewels',
    title: 'Shazva Jewels',
    subtitle: 'Jewellery E-Commerce',
    statusTag: 'Live',
    description:
      'Luxury jewellery storefront crafted for rich product visuals, instant filtering, and mobile checkout.',
    ctaLabel: 'Visit',
    url: PortfolioConst.shazvajewelsUrl,
    livePreviewIndex: 3,
    accent: '#D97706',
    categories: ['fullStack'],
    stack: ['E-Commerce', 'MERN'],
    assetLogo: '/assets/icons/shazvajewels.png',
  },
  {
    id: 'screl_apps',
    title: 'SCREL Mobile Apps',
    subtitle: 'Production Flutter · 3+ Yrs',
    statusTag: 'Shipped',
    description:
      'Cross-platform Flutter apps built with Riverpod, Clean Architecture, AES-256 security & Shorebird OTA.',
    ctaLabel: 'Connect',
    url: null,
    accent: '#0284C7',
    categories: ['flutter'],
    stack: ['Flutter', 'Riverpod'],
    assetLogo: '/assets/experience/screl.png',
  },
  {
    id: 'flutter_core_168365',
    title: 'Flutter Core #168365',
    subtitle: 'flutter/flutter Proposal',
    statusTag: 'Accepted',
    description:
      'Official Flutter feature proposal accepted by the Flutter team to simplify conditional widget layouts.',
    ctaLabel: 'Issue',
    url: PortfolioConst.flutterIssueUrl,
    accent: '#0F766E',
    categories: ['openSource', 'flutter'],
    stack: ['Flutter SDK', 'Dart'],
    useFlutterLogo: true,
  },
  {
    id: 'smart_popup',
    title: 'smart_popup',
    subtitle: 'Overlays & Popups',
    statusTag: 'pub.dev',
    description:
      'Declarative popups and anchored overlays for Flutter with smooth zero-jank animations.',
    ctaLabel: 'pub.dev',
    url: 'https://pub.dev/packages/smart_popup',
    accent: '#027DFD',
    categories: ['openSource', 'flutter'],
    stack: ['Dart', 'Flutter'],
    assetLogo: '/assets/icons/dart.png',
  },
  {
    id: 'free_scroll',
    title: 'free_scroll',
    subtitle: '2D Scrolling Canvas',
    statusTag: 'pub.dev',
    description:
      'Smooth bidirectional scrolling viewport built for interactive canvases, boards & custom layouts.',
    ctaLabel: 'pub.dev',
    url: 'https://pub.dev/packages/free_scroll',
    accent: '#027DFD',
    categories: ['openSource', 'flutter'],
    stack: ['Dart', 'Gestures'],
    assetLogo: '/assets/icons/dart.png',
  },
  {
    id: 'atlas_picker',
    title: 'atlas_picker',
    subtitle: 'Adaptive Selection',
    statusTag: 'pub.dev',
    description:
      'Sleek, customizable picker component tuned for responsive mobile and web Flutter interfaces.',
    ctaLabel: 'pub.dev',
    url: 'https://pub.dev/packages/atlas_picker',
    accent: '#027DFD',
    categories: ['openSource', 'flutter'],
    stack: ['Dart', 'UI Kit'],
    assetLogo: '/assets/icons/dart.png',
  },
  {
    id: 'smart_accelerometer',
    title: 'smart_accelerometer',
    subtitle: 'Motion Sensors',
    statusTag: 'pub.dev',
    description:
      'Lightweight sensor stream providing filtered accelerometer data for motion-reactive Flutter apps.',
    ctaLabel: 'pub.dev',
    url: 'https://pub.dev/packages/smart_accelerometer',
    accent: '#027DFD',
    categories: ['openSource', 'flutter'],
    stack: ['Dart', 'Sensors'],
    assetLogo: '/assets/icons/dart.png',
  },
];

export const FeaturedBuildsCard: React.FC = () => {
  const dispatch = useAppDispatch();
  const selectedPreviewIndex = useAppSelector(
    (s) => s.portfolio.selectedPreviewIndex
  );
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0);
  const { isMobile, isDesktop } = useViewport();

  const selectedCategory = projectCategories[selectedCategoryIndex];
  const filteredProjects = portfolioProjects.filter((p) =>
    p.categories.includes(selectedCategory.key)
  );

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
        </div>

        <div className="mt-3 w-full overflow-hidden rounded-[18px] border border-[#ECECF2] bg-white">
          {/* Category Tabs (without All Projects) */}
          <div
            className="flex items-center justify-between gap-2"
            style={{
              paddingLeft: isMobile ? 10 : 14,
              paddingRight: isMobile ? 10 : 14,
              paddingTop: 10,
              paddingBottom: 10,
            }}
          >
            <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-[6px] overflow-x-auto">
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
              <span className="shrink-0 text-[11px] font-medium text-[#71717A]">
                {filteredProjects.length} items
              </span>
            )}
          </div>

          <div className="h-px w-full bg-[#F0F0F5]" />

          {/* Compact Cards Grid */}
          <div
            key={selectedCategory.key}
            className={`animate-fade-in-up grid grid-cols-1 gap-[10px] md:grid-cols-2 ${
              isDesktop
                ? 'no-scrollbar max-h-[455px] overflow-x-hidden overflow-y-auto'
                : ''
            }`}
            style={{ padding: isMobile ? 10 : 14 }}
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
      className="shrink-0 cursor-pointer rounded-[20px] px-3 py-[6px] text-[11.4px] whitespace-nowrap transition-colors duration-150"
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

const ProjectBrandIcon: React.FC<{ project: PortfolioProject }> = ({
  project,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="flex h-[34px] w-[34px] shrink-0 items-center justify-center overflow-hidden rounded-[9px] bg-white"
      style={{
        border: `1px solid ${hexWithAlpha(project.accent, 0.22)}`,
      }}
    >
      {project.useFlutterLogo ? (
        <FlutterLogo size={18} />
      ) : (
        <img
          src={
            imgError
              ? '/assets/icons/gitHub.png'
              : (project.assetLogo ?? '/assets/icons/flutter.png')
          }
          alt={project.title}
          onError={() => setImgError(true)}
          className="h-[22px] w-[22px] rounded-[5px] object-contain"
        />
      )}
    </div>
  );
};

const ProjectCardTile: React.FC<{
  project: PortfolioProject;
  isPreviewing: boolean;
  onPreview?: () => void;
}> = ({ project, isPreviewing, onPreview }) => {
  const [hovered, setHovered] = useState(false);

  const handleOpen = () => {
    if (project.url) {
      openExternalUrl(project.url);
    } else {
      WhatsAppLauncher.launch();
    }
  };

  const bgColor = isPreviewing
    ? mixWithWhite(project.accent, 0.045)
    : hovered
      ? '#FFFFFF'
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
      className="flex h-full cursor-pointer flex-col rounded-[14px] p-3 transition-all duration-150"
      style={{
        backgroundColor: bgColor,
        border: `1px solid ${borderColor}`,
        boxShadow: hovered ? '0 4px 14px rgba(15, 23, 42, 0.05)' : 'none',
      }}
    >
      {/* Top Row: Real Navicon + Title + Status Pill */}
      <div className="flex items-center gap-[9px]">
        <ProjectBrandIcon project={project} />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13px] leading-tight font-bold text-[#1e1e1e]">
            {project.title}
          </div>
          <div className="mt-[2px] truncate text-[10.8px] font-medium text-[#71717A]">
            {project.subtitle}
          </div>
        </div>
        <span
          className="shrink-0 rounded-full px-2 py-[2.5px] text-[9.8px] font-semibold"
          style={{
            backgroundColor: mixWithWhite(project.accent, 0.1),
            color: project.accent,
          }}
        >
          {project.statusTag}
        </span>
      </div>

      {/* Subtle colored highlight bar without generated/AI icons */}
      {project.highlightNote && (
        <div
          className="mt-2 flex items-center gap-1.5 rounded-lg px-2 py-1 text-[10.4px] font-semibold"
          style={{
            backgroundColor: mixWithWhite(project.accent, 0.08),
            color: project.accent,
            border: `1px solid ${hexWithAlpha(project.accent, 0.2)}`,
          }}
        >
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full"
            style={{ backgroundColor: project.accent }}
          />
          <span className="truncate">{project.highlightNote}</span>
        </div>
      )}

      {/* Concise 2-line Description */}
      <p className="mt-2 line-clamp-2 text-[11.4px] leading-[1.42] text-[#52525B]">
        {project.description}
      </p>

      <div className="flex-1" />

      {/* Compact Footer */}
      <div className="mt-2.5 flex items-center justify-between gap-1.5 border-t border-[#F0F0F5] pt-2">
        <div className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden">
          {project.stack.map((tech) => {
            const isFreeHighlight =
              tech === '100% Free' ||
              tech === 'Zero API' ||
              tech === 'Multi-Tenant ERP';
            return (
              <span
                key={tech}
                className="truncate rounded-full px-[7px] py-[2px] text-[9.8px] font-semibold"
                style={{
                  backgroundColor: isFreeHighlight
                    ? mixWithWhite(project.accent, 0.1)
                    : '#FFFFFF',
                  border: `1px solid ${
                    isFreeHighlight
                      ? hexWithAlpha(project.accent, 0.28)
                      : '#EAEAF2'
                  }`,
                  color: isFreeHighlight ? project.accent : '#52525B',
                }}
              >
                {tech}
              </span>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {onPreview && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPreview();
              }}
              title="Preview in WebView"
              className="flex cursor-pointer items-center gap-1 rounded-full px-[7px] py-[3px] text-[10px] font-semibold transition-colors"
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
              <Eye size={10.5} />
              <span>{isPreviewing ? 'Viewing' : 'View'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleOpen();
            }}
            className="flex cursor-pointer items-center gap-0.5 rounded-full px-2 py-[3px] text-[10px] font-semibold transition-colors"
            style={{
              backgroundColor: hovered
                ? project.accent
                : mixWithWhite(project.accent, 0.09),
              color: hovered ? '#FFFFFF' : project.accent,
            }}
          >
            <span>{project.ctaLabel}</span>
            <ArrowUpRight size={10.5} />
          </button>
        </div>
      </div>
    </div>
  );
};
