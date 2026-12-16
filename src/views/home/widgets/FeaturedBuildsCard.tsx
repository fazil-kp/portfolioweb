import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  HeartPulse,
  Mail,
  Package,
  Rocket,
  Server,
  Terminal,
} from 'lucide-react';
import {
  PortfolioConst,
  hexWithAlpha,
  mixWithWhite,
  openExternalUrl,
} from '../../../core/constants/constants';
import { WhatsAppLauncher } from '../../../core/helpers/whatsappHelper';
import { useViewport } from '../../../core/hooks/useViewport';
import { ImageCacheService } from '../../../core/services/imageCacheService';
import { AttachedTabBar } from '../../../core/widgets/AttachedTabBar';
import { CustomContainer } from '../../../core/widgets/CustomContainer';
import { FlutterLogo } from '../../../core/widgets/FlutterLogo';
import { ENGINEERING_ROW_DESKTOP_HEIGHT } from './EngineeringBlueprintCard';

interface FeaturedBuild {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  roleBadge: string;
  summary: string;
  highlights: string[];
  stack: string[];
  metrics: [string, string][];
  ctaLabel: string;
  url: string | null;
  accent: string;
  assetLogo?: string;
  icon?: React.ReactNode;
  useFlutterLogo?: boolean;
}

const featuredBuilds: FeaturedBuild[] = [
  {
    id: 'vijayajalakam',
    tabLabel: 'Vijayajalakam',
    title: 'Vijayajalakam Platform',
    subtitle: 'Full Software Ecosystem · Oct 2026 - Present',
    roleBadge: 'FDE · Full-Stack',
    summary:
      'Designing, engineering, and deploying end-to-end software infrastructure for Vijayajalakam across web, mobile, and backend operations.',
    highlights: [
      'End-to-end architecture from UI workflows to backend APIs',
      'Production web platform & automated administrative tooling',
      'Rapid field iteration and zero-downtime cloud deployments',
    ],
    stack: ['Flutter', 'React.js', 'Node.js', 'MongoDB', '.NET', 'Vercel'],
    metrics: [
      ['Scope', 'End-to-End'],
      ['Delivery', 'Production'],
      ['Role', 'FDE'],
    ],
    ctaLabel: 'Visit Live Site',
    url: PortfolioConst.vijayajalakamAdminUrl,
    accent: '#4F46E5',
    assetLogo: '/assets/experience/vijayajalakam.png',
  },
  {
    id: 'mern_dotnet',
    tabLabel: 'MERN & .NET',
    title: 'Full-Stack Web & Enterprise APIs',
    subtitle: 'MERN Stack · C# / ASP.NET Core · SQL & NoSQL',
    roleBadge: 'Backend & Web',
    summary:
      'Architecting scalable web platforms and enterprise REST APIs with MERN Stack and .NET Core — built for speed, security, and maintainability.',
    highlights: [
      'ASP.NET Core Web API & Entity Framework with SQL Server',
      'React.js + Node.js + Express.js + MongoDB real-time dashboards',
      'JWT authentication, role-based access, and cloud CI/CD pipelines',
    ],
    stack: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'C#',
      '.NET Core',
      'SQL Server',
    ],
    metrics: [
      ['APIs', 'REST & Auth'],
      ['Data', 'SQL & NoSQL'],
      ['Cloud', 'AWS · Vercel'],
    ],
    ctaLabel: 'Discuss Architecture',
    url: null,
    accent: '#7C3AED',
    icon: <Server size={20} />,
  },
  {
    id: 'medizintek',
    tabLabel: 'MedizinTek',
    title: 'MedizinTek Health Platform',
    subtitle: 'Healthcare Technology Web Platform · Live',
    roleBadge: 'Full-Stack & Web',
    summary:
      'Modern healthcare & medical technology platform engineered for clarity, high performance, and seamless multi-device discovery.',
    highlights: [
      'Responsive UI architecture tuned for mobile & desktop',
      'Clean clinical product & service discovery flows',
      'Fast cloud delivery with optimized asset loading',
    ],
    stack: ['React.js', 'Node.js', 'Tailwind CSS', 'REST APIs', 'Cloud'],
    metrics: [
      ['Platform', 'Web'],
      ['UX', 'Responsive'],
      ['Status', 'Live'],
    ],
    ctaLabel: 'Open MedizinTek',
    url: PortfolioConst.medizintekUrl,
    accent: '#059669',
    icon: <HeartPulse size={20} />,
  },
  {
    id: 'pub_packages',
    tabLabel: 'pub.dev Suite',
    title: '4 Open-Source Flutter Packages',
    subtitle: 'smart_popup · free_scroll · atlas_picker · smart_accelerometer',
    roleBadge: 'Package Author',
    summary:
      'Developer-focused Flutter utility plugins published on pub.dev with clean APIs, zero-jank animations, and cross-platform support.',
    highlights: [
      'Modular, null-safe Dart APIs built for production apps',
      'Smooth gesture, layout, and sensor abstractions',
      'Documented examples and verified pub.dev publisher profile',
    ],
    stack: ['Dart', 'Flutter', 'CustomPaint', 'Sensors', 'Animations'],
    metrics: [
      ['Published', '4 Packages'],
      ['Target', 'All Platforms'],
      ['Publisher', 'Verified'],
    ],
    ctaLabel: 'Explore pub.dev',
    url: PortfolioConst.pubUrl,
    accent: '#0284C7',
    assetLogo: '/assets/icons/dart.png',
  },
  {
    id: 'flutter_core',
    tabLabel: 'Flutter Core',
    title: 'Flutter Framework Contribution',
    subtitle: 'flutter/flutter · Issue #168365',
    roleBadge: 'Official Contributor',
    summary:
      'Authored and proposed the Conditional Layout Wrapping feature request (#168365), officially accepted by the Flutter team.',
    highlights: [
      'Clean API ergonomics proposal for conditional widget wrapping',
      'Reviewed and officially accepted in flutter/flutter',
      'Eliminates nested boilerplate in reactive Flutter trees',
    ],
    stack: ['Flutter SDK', 'Dart', 'Widget Tree', 'Open Source'],
    metrics: [
      ['Repo', 'flutter/flutter'],
      ['Issue', '#168365'],
      ['Status', 'Accepted'],
    ],
    ctaLabel: 'View Issue #168365',
    url: PortfolioConst.flutterIssueUrl,
    accent: '#0F766E',
    useFlutterLogo: true,
  },
];

export const FeaturedBuildsCard: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const { isMobile } = useViewport();
  const active = featuredBuilds[selectedIndex];

  return (
    <CustomContainer enableIcon={false}>
      <div style={{ padding: isMobile ? 12 : 18 }}>
        <div className="flex items-center">
          <span className="min-w-0 flex-1 truncate text-[15px] font-bold tracking-[-0.2px] text-[#1e1e1e]">
            Selected Work &amp; Systems
          </span>
          <span className="ml-2 shrink-0 rounded-[20px] border border-[#E6E6EF] bg-white px-[9px] py-1 text-[11px] font-semibold text-[#52525B]">
            {featuredBuilds.length} Highlights
          </span>
        </div>

        <div className="mt-3 w-full overflow-hidden rounded-[18px] border border-[#ECECF2] bg-white">
          <AttachedTabBar
            compactBreakpoint={470}
            selectedIndex={selectedIndex}
            items={featuredBuilds.map((b) => ({
              label: b.tabLabel,
              accent: b.accent,
            }))}
            onSelect={(idx) => {
              if (idx === selectedIndex) return;
              setSlideDir(idx > selectedIndex ? 1 : -1);
              setSelectedIndex(idx);
            }}
          />

          <div
            key={active.id}
            className={
              slideDir > 0 ? 'animate-panel-right' : 'animate-panel-left'
            }
          >
            <BuildDetailPanel item={active} />
          </div>
        </div>
      </div>
    </CustomContainer>
  );
};

const BuildDetailPanel: React.FC<{ item: FeaturedBuild }> = ({ item }) => {
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const { isMobile } = useViewport();

  return (
    <div style={{ padding: isMobile ? 14 : 18 }}>
      <div className="flex items-center">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px]"
          style={{
            backgroundColor: mixWithWhite(item.accent, 0.08),
            border: `1px solid ${hexWithAlpha(item.accent, 0.22)}`,
            color: item.accent,
          }}
        >
          {item.useFlutterLogo ? (
            <FlutterLogo size={20} />
          ) : item.icon ? (
            item.icon
          ) : (
            <img
              src={item.assetLogo ?? '/assets/icons/flutter.png'}
              alt={item.title}
              className="h-[26px] w-[26px] rounded-[6px] object-contain"
            />
          )}
        </div>

        <div className="ml-[10px] min-w-0 flex-1">
          <div className="truncate text-[14.5px] font-bold text-[#1e1e1e]">
            {item.title}
          </div>
          <div className="mt-[2px] truncate text-[11.5px] font-medium text-[#71717A]">
            {item.subtitle}
          </div>
        </div>

        <span
          className="ml-2 shrink-0 rounded-[20px] px-[9px] py-1 text-[10.8px] font-semibold"
          style={{
            backgroundColor: mixWithWhite(item.accent, 0.1),
            color: item.accent,
          }}
        >
          {item.roleBadge}
        </span>
      </div>

      <p className="mt-3 text-[12.6px] leading-[1.5] text-[#3F3F46]">
        {item.summary}
      </p>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {item.metrics.map(([label, value]) => (
          <div
            key={label}
            className="rounded-[11px] border border-[#EEEEF4] bg-[#FAFAFD] px-[10px] py-2"
          >
            <div className="truncate text-[10px] font-medium text-[#71717A]">
              {label}
            </div>
            <div className="mt-[2px] truncate text-[11.8px] font-bold text-[#1e1e1e]">
              {value}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-col gap-[6px]">
        {item.highlights.map((point, idx) => (
          <div key={idx} className="flex items-start gap-[7px]">
            <CheckCircle2
              size={13.5}
              className="mt-[2px] shrink-0"
              style={{ color: item.accent }}
            />
            <span className="text-[12px] leading-[1.35] text-[#52525B]">
              {point}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-[6px]">
        {item.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-[20px] border border-[#ECECEF] bg-[#F7F7FA] px-[9px] py-[4.5px] text-[11px] font-semibold text-[#3F3F46]"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-[14px] h-px w-full bg-[#F1F1F5]" />

      <div className="mt-3 flex items-center">
        <span className="min-w-0 flex-1 truncate text-[11.5px] font-medium text-[#71717A]">
          Production Verified
        </span>
        <button
          type="button"
          onClick={() => {
            if (item.url) {
              openExternalUrl(item.url);
            } else {
              WhatsAppLauncher.launch();
            }
          }}
          onMouseEnter={() => setIsCtaHovered(true)}
          onMouseLeave={() => setIsCtaHovered(false)}
          className="ml-2 flex shrink-0 cursor-pointer items-center gap-[5px] rounded-[20px] px-3 py-[7px] transition-colors duration-150"
          style={{
            backgroundColor: isCtaHovered
              ? item.accent
              : mixWithWhite(item.accent, 0.1),
            border: `1px solid ${hexWithAlpha(item.accent, 0.35)}`,
            color: isCtaHovered ? '#FFFFFF' : item.accent,
          }}
        >
          <span className="text-[11.8px] font-semibold">{item.ctaLabel}</span>
          <ArrowUpRight size={13} />
        </button>
      </div>
    </div>
  );
};

export const EngineeringToolboxRow: React.FC = () => {
  const { isDesktop } = useViewport();

  if (!isDesktop) {
    return (
      <div className="flex flex-col gap-5">
        <CoreExpertiseCard />
        <QuickConnectCard />
      </div>
    );
  }

  return (
    <div className="flex items-start gap-5">
      <div className="min-w-0 flex-1">
        <CoreExpertiseCard />
      </div>
      <div className="min-w-0 flex-1">
        <QuickConnectCard />
      </div>
    </div>
  );
};

interface ExpertisePillar {
  title: string;
  subtitle: string;
  badge: string;
  iconUrl: string;
  fallbackAsset?: string;
  fallbackIcon: React.ReactNode;
  accent: string;
}

const expertisePillars: ExpertisePillar[] = [
  {
    title: 'FDE',
    subtitle: 'Idea to Prod',
    badge: 'Lead',
    iconUrl: ImageCacheService.fdeIconUrl,
    fallbackIcon: <Rocket size={18} />,
    accent: '#4F46E5',
  },
  {
    title: 'Flutter',
    subtitle: 'Mobile & Web',
    badge: '3+ Yrs',
    iconUrl: ImageCacheService.flutterIconUrl,
    fallbackAsset: '/assets/icons/flutter.png',
    fallbackIcon: <Package size={18} />,
    accent: '#0284C7',
  },
  {
    title: 'MERN',
    subtitle: 'React · Node',
    badge: 'Full',
    iconUrl: ImageCacheService.mernIconUrl,
    fallbackIcon: <Code2 size={18} />,
    accent: '#059669',
  },
  {
    title: '.NET',
    subtitle: 'C# · Core API',
    badge: 'APIs',
    iconUrl: ImageCacheService.dotNetIconUrl,
    fallbackIcon: <Terminal size={18} />,
    accent: '#7C3AED',
  },
];

const CoreExpertiseCard: React.FC = () => {
  const { isDesktop, isMobile } = useViewport();

  return (
    <CustomContainer
      enableIcon={false}
      style={{
        height: isDesktop ? ENGINEERING_ROW_DESKTOP_HEIGHT : undefined,
        padding: isMobile ? 14 : 18,
      }}
      className="flex flex-col"
    >
      <div className="flex items-center">
        <span className="min-w-0 flex-1 truncate text-[15px] font-bold tracking-[-0.2px] text-[#1e1e1e]">
          Core Expertise
        </span>
        <span className="ml-2 shrink-0 rounded-[20px] border border-[#E6E6F0] bg-white px-[9.5px] py-1 text-[10.6px] font-semibold text-[#52525B]">
          4 Pillars
        </span>
      </div>

      <div
        className={`mt-3 flex flex-col ${
          isDesktop ? 'flex-1 justify-between gap-2' : 'gap-[9px]'
        }`}
      >
        {expertisePillars.map((pillar) => (
          <div key={pillar.title} className={isDesktop ? 'flex min-h-0 flex-1' : ''}>
            <ExpertiseTile pillar={pillar} />
          </div>
        ))}
      </div>
    </CustomContainer>
  );
};

const ExpertiseTile: React.FC<{ pillar: ExpertisePillar }> = ({ pillar }) => {
  const [hovered, setHovered] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex w-full items-center rounded-[14px] px-3 py-2 transition-all duration-150"
      style={{
        backgroundColor: hovered ? mixWithWhite(pillar.accent, 0.045) : '#FFFFFF',
        border: `1px solid ${
          hovered ? hexWithAlpha(pillar.accent, 0.42) : '#EAEAF2'
        }`,
      }}
    >
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] transition-colors duration-150"
        style={{
          backgroundColor: mixWithWhite(pillar.accent, hovered ? 0.16 : 0.11),
          border: `1px solid ${hexWithAlpha(pillar.accent, hovered ? 0.28 : 0.16)}`,
          color: pillar.accent,
        }}
      >
        {!imgFailed ? (
          <img
            src={pillar.iconUrl}
            alt={pillar.title}
            onError={() => setImgFailed(true)}
            className="h-[21px] w-[21px] object-contain"
          />
        ) : pillar.fallbackAsset ? (
          <img
            src={pillar.fallbackAsset}
            alt={pillar.title}
            className="h-[19px] w-[19px] object-contain"
          />
        ) : (
          pillar.fallbackIcon
        )}
      </div>

      <div className="ml-[11px] min-w-0 flex-1">
        <div className="truncate text-[13.5px] leading-[1.15] font-bold tracking-[-0.2px] text-[#1e1e1e]">
          {pillar.title}
        </div>
        <div className="mt-[2px] truncate text-[11.2px] leading-[1.15] font-medium text-[#71717A]">
          {pillar.subtitle}
        </div>
      </div>

      <span
        className="ml-2 shrink-0 rounded-[20px] px-[9px] py-1 text-[10.2px] font-bold"
        style={{
          backgroundColor: mixWithWhite(pillar.accent, 0.09),
          border: `1px solid ${hexWithAlpha(pillar.accent, 0.2)}`,
          color: pillar.accent,
        }}
      >
        {pillar.badge}
      </span>
    </div>
  );
};

const QuickConnectCard: React.FC = () => {
  const [hovered, setHovered] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);
  const [mailHovered, setMailHovered] = useState(false);
  const { isDesktop } = useViewport();

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex w-full flex-col justify-between overflow-hidden rounded-[22px] p-[18px] transition-colors duration-200"
      style={{
        height: isDesktop ? ENGINEERING_ROW_DESKTOP_HEIGHT : undefined,
        background:
          'linear-gradient(135deg, #14141B 0%, #1D1D2A 50%, #111117 100%)',
        border: `1px solid ${
          hovered ? 'rgba(99, 102, 241, 0.55)' : '#272733'
        }`,
      }}
    >
      <div
        className="pointer-events-none absolute -right-[35px] -bottom-[45px] h-[150px] w-[150px] rounded-full transition-all duration-200"
        style={{
          background: `radial-gradient(circle, rgba(99, 102, 241, ${
            hovered ? 0.3 : 0.16
          }) 0%, rgba(99, 102, 241, 0) 70%)`,
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center gap-[6px]">
            <div
              className="inline-flex min-w-0 items-center gap-[6px] rounded-[20px] px-[9px] py-1"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
              }}
            >
              <span className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#34D399]" />
              <span className="truncate text-[10.8px] font-semibold text-white/90">
                Open to Collaborate
              </span>
            </div>

            <span
              className="hidden shrink-0 rounded-[20px] px-2 py-1 text-[10.2px] font-semibold text-[#C7D2FE] sm:inline-block"
              style={{
                backgroundColor: 'rgba(99, 102, 241, 0.16)',
                border: '1px solid rgba(129, 140, 248, 0.28)',
              }}
            >
              Remote
            </span>
          </div>

          <h3 className="mt-[14px] truncate text-[17px] font-bold tracking-[-0.3px] text-white">
            Have an idea to ship?
          </h3>
          <p className="mt-[5px] line-clamp-2 text-[12px] leading-[1.42] text-[#A1A1AA]">
            FDE · Flutter · MERN · .NET — end-to-end engineering from UI to cloud.
          </p>
        </div>

        <div
          className={`flex flex-col gap-[7px] rounded-[14px] px-[11px] py-[10px] ${
            !isDesktop ? 'mt-[14px]' : ''
          }`}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.055)',
            border: '1px solid rgba(255, 255, 255, 0.09)',
          }}
        >
          {[
            'Cross-Platform Mobile & Web Apps',
            'Scalable MERN & .NET Core APIs',
            'Fast Cloud & CI/CD Deployment',
          ].map((label) => (
            <div key={label} className="flex items-center gap-[7px]">
              <CheckCircle2 size={13} className="shrink-0 text-[#34D399]" />
              <span className="truncate text-[11.4px] font-medium text-white/85">
                {label}
              </span>
            </div>
          ))}
        </div>

        <div className={`flex items-center gap-2 ${!isDesktop ? 'mt-[14px]' : ''}`}>
          <button
            type="button"
            onClick={() => WhatsAppLauncher.launch()}
            onMouseEnter={() => setCtaHovered(true)}
            onMouseLeave={() => setCtaHovered(false)}
            className="flex h-10 flex-1 cursor-pointer items-center justify-center gap-[5px] rounded-[11px] px-3 transition-colors duration-150"
            style={{
              backgroundColor: ctaHovered ? '#EEF2FF' : '#FFFFFF',
              color: '#14141B',
            }}
          >
            <span className="truncate text-[12px] font-bold">Start a Chat</span>
            <ArrowUpRight size={13} />
          </button>

          <button
            type="button"
            onClick={() => {
              window.location.href = `mailto:${PortfolioConst.emailAddress}`;
            }}
            onMouseEnter={() => setMailHovered(true)}
            onMouseLeave={() => setMailHovered(false)}
            aria-label="Send Email"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[11px] text-white transition-colors duration-150"
            style={{
              backgroundColor: mailHovered
                ? 'rgba(255, 255, 255, 0.16)'
                : 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
            }}
          >
            <Mail size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};
