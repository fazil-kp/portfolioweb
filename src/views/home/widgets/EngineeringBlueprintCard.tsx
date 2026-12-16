import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  LayoutDashboard,
  Network,
  Rocket,
  Server,
} from 'lucide-react';
import {
  PortfolioConst,
  hexWithAlpha,
  mixWithWhite,
  openExternalUrl,
} from '../../../core/constants/constants';
import { useViewport } from '../../../core/hooks/useViewport';
import { CustomContainer } from '../../../core/widgets/CustomContainer';
import { FlutterLogo } from '../../../core/widgets/FlutterLogo';
import { pubPackagesData } from '../../../models/pubPackagesData';

export const ENGINEERING_ROW_DESKTOP_HEIGHT = 460;

interface BlueprintStage {
  number: string;
  label: string;
  title: string;
  description: string;
  deliverables: string[];
  artifactTitle: string;
  statusTag: string;
  stack: string[];
  icon: React.ReactNode;
  accent: string;
}

const blueprintStages: BlueprintStage[] = [
  {
    number: '01',
    label: 'Architect',
    title: 'System & API Architecture',
    description:
      'Designing clean domain boundaries, Riverpod state flows, and schema contracts across Flutter, MERN & .NET Core.',
    deliverables: [
      'Clean feature modules & predictable state flows',
      'Normalized SQL / NoSQL schemas & REST contracts',
    ],
    artifactTitle: 'architecture.md · Domain + API Spec',
    statusTag: 'SPEC',
    stack: ['Clean Arch', 'Riverpod', 'MongoDB', 'SQL Server'],
    icon: <Network size={14.5} />,
    accent: '#4F46E5',
  },
  {
    number: '02',
    label: 'Craft UI',
    title: 'Fluid Cross-Platform UI',
    description:
      'Building adaptive 60fps mobile and web interfaces with reusable design tokens and tactile micro-interactions.',
    deliverables: [
      'Responsive mobile, tablet & desktop bento grids',
      'Zero-jank animations & accessible contrast',
    ],
    artifactTitle: 'theme_tokens.dart · Adaptive UI Kit',
    statusTag: '60FPS',
    stack: ['Flutter', 'React.js', 'Hooks', 'Figma'],
    icon: <LayoutDashboard size={14.5} />,
    accent: '#0284C7',
  },
  {
    number: '03',
    label: 'Backend',
    title: 'Resilient APIs & Data Layer',
    description:
      'Engineering secure backend services with role-based access, real-time sockets, and indexed database queries.',
    deliverables: [
      'ASP.NET Core & Node/Express REST microservices',
      'AES-256 encryption, JWT auth & Socket.io sync',
    ],
    artifactTitle: 'server.cs · Auth + Real-Time APIs',
    statusTag: 'SECURE',
    stack: ['ASP.NET Core', 'Node.js', 'Express', 'Socket.io'],
    icon: <Server size={14.5} />,
    accent: '#7C3AED',
  },
  {
    number: '04',
    label: 'Ship',
    title: 'Zero-Downtime Delivery',
    description:
      'Automating cloud deployments across AWS, DigitalOcean, and Vercel with instant Shorebird OTA patches in production.',
    deliverables: [
      'Automated CI/CD build, test & release pipelines',
      'Instant Shorebird OTA patches & rollback safety',
    ],
    artifactTitle: 'deploy.yml · Shorebird + Cloud CI/CD',
    statusTag: 'LIVE',
    stack: ['AWS EC2/S3', 'Vercel', 'Shorebird', 'CI/CD'],
    icon: <Rocket size={14.5} />,
    accent: '#059669',
  },
];

const pubPackages = pubPackagesData.map((pkg) => pkg.name);

export const EngineeringBlueprintCard: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(3);
  const { isDesktop, isMobile } = useViewport();
  const active = blueprintStages[selectedIndex];

  return (
    <CustomContainer
      enableIcon={false}
      style={{
        height: isDesktop ? ENGINEERING_ROW_DESKTOP_HEIGHT : undefined,
        padding: isMobile ? 14 : 18,
      }}
      className="flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center">
        <span className="min-w-0 flex-1 truncate text-[15px] font-bold tracking-[-0.2px] text-[#1e1e1e]">
          Engineering Blueprint
        </span>
        <div className="ml-2 flex shrink-0 items-center gap-[6px] rounded-[20px] border border-[#E6E6F0] bg-white px-[10px] py-1">
          <span
            className="h-[6px] w-[6px] rounded-full"
            style={{ backgroundColor: active.accent }}
          />
          <span className="text-[10.8px] font-semibold text-[#52525B]">
            Idea to Prod
          </span>
        </div>
      </div>

      {/* Main split */}
      {isDesktop ? (
        <div className="mt-3 flex min-h-0 flex-1 items-stretch gap-3">
          <div className="flex min-w-0 flex-[35] flex-col justify-between gap-2">
            {blueprintStages.map((stage, i) => (
              <div key={stage.number} className="flex min-h-0 flex-1">
                <StageTile
                  stage={stage}
                  isSelected={selectedIndex === i}
                  onTap={() => setSelectedIndex(i)}
                />
              </div>
            ))}
          </div>
          <div className="min-w-0 flex-[65]">
            <BlueprintDetailPanel
              key={active.number}
              stage={active}
              totalStages={blueprintStages.length}
              isDesktop={true}
            />
          </div>
        </div>
      ) : (
        <div className="mt-3 flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-2">
            {blueprintStages.map((stage, i) => (
              <StageTile
                key={stage.number}
                stage={stage}
                isSelected={selectedIndex === i}
                onTap={() => setSelectedIndex(i)}
              />
            ))}
          </div>
          <BlueprintDetailPanel
            key={active.number}
            stage={active}
            totalStages={blueprintStages.length}
            isDesktop={false}
          />
        </div>
      )}

      {/* Bottom pub.dev bar */}
      <div className="mt-3">
        <PubPackagesBar isDesktop={isDesktop} />
      </div>
    </CustomContainer>
  );
};

const StageTile: React.FC<{
  stage: BlueprintStage;
  isSelected: boolean;
  onTap: () => void;
}> = ({ stage, isSelected, onTap }) => {
  const [hovered, setHovered] = useState(false);

  const bgColor = isSelected
    ? mixWithWhite(stage.accent, 0.045)
    : hovered
      ? '#FCFCFE'
      : '#FFFFFF';

  const borderColor = isSelected
    ? hexWithAlpha(stage.accent, 0.45)
    : hovered
      ? '#D5D5E2'
      : '#EAEAF2';

  return (
    <button
      type="button"
      onClick={onTap}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex w-full cursor-pointer items-center rounded-[13px] px-[10px] py-[6px] text-left transition-all duration-150"
      style={{
        backgroundColor: bgColor,
        border: `${isSelected ? 1.25 : 1}px solid ${borderColor}`,
      }}
    >
      <div
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8.5px] transition-colors duration-150"
        style={{
          backgroundColor: isSelected
            ? mixWithWhite(stage.accent, 0.14)
            : '#F4F4F8',
          border: `1px solid ${
            isSelected ? hexWithAlpha(stage.accent, 0.22) : 'transparent'
          }`,
          color: isSelected ? stage.accent : '#71717A',
        }}
      >
        {stage.icon}
      </div>
      <span
        className="ml-2 min-w-0 flex-1 truncate text-[12.2px]"
        style={{
          color: isSelected ? '#1e1e1e' : '#52525B',
          fontWeight: isSelected ? 700 : 600,
        }}
      >
        {stage.label}
      </span>
      <span
        className="ml-1 shrink-0 text-[11px] font-bold tabular-nums"
        style={{ color: isSelected ? stage.accent : '#A1A1AA' }}
      >
        {stage.number}
      </span>
    </button>
  );
};

const BlueprintDetailPanel: React.FC<{
  stage: BlueprintStage;
  totalStages: number;
  isDesktop: boolean;
}> = ({ stage, totalStages, isDesktop }) => {
  return (
    <div
      className={`animate-fade-in-up flex w-full flex-col overflow-hidden rounded-[16px] border border-[#EAEAF2] bg-white p-[14px] ${
        isDesktop ? 'h-full' : ''
      }`}
    >
      <div className="flex items-center">
        <span
          className="shrink-0 rounded-[20px] px-[8.5px] py-[3.5px] text-[10.5px] font-bold"
          style={{
            backgroundColor: mixWithWhite(stage.accent, 0.1),
            border: `1px solid ${hexWithAlpha(stage.accent, 0.25)}`,
            color: stage.accent,
          }}
        >
          Stage {stage.number}
        </span>

        <span className="ml-2 min-w-0 flex-1 truncate text-[13.5px] font-bold tracking-[-0.2px] text-[#1e1e1e]">
          {stage.title}
        </span>

        <span className="ml-[6px] shrink-0 rounded-[12px] border border-[#EAEAF2] bg-[#F6F7FA] px-[7px] py-[2.5px] text-[10.2px] font-semibold text-[#71717A] tabular-nums">
          {stage.number}/0{totalStages}
        </span>
      </div>

      <p
        className={`mt-[7px] text-[11.6px] leading-[1.4] text-[#52525B] ${
          isDesktop ? 'line-clamp-2' : 'line-clamp-3'
        }`}
      >
        {stage.description}
      </p>

      <div
        className={`mt-2 flex flex-col justify-center gap-[5px] rounded-[11px] border border-[#ECECF4] bg-[#F8F9FC] px-[10.5px] py-[7.5px] ${
          isDesktop ? 'flex-1' : ''
        }`}
      >
        {stage.deliverables.map((point, idx) => (
          <div key={idx} className="flex items-center gap-[6.5px]">
            <CheckCircle2
              size={13.5}
              className="shrink-0"
              style={{ color: stage.accent }}
            />
            <span className="truncate text-[11.2px] leading-[1.25] font-medium text-[#27272A]">
              {point}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center rounded-[10px] border border-[#27272A] bg-[#18181B] px-[10.5px] py-[6.5px]">
        <span
          className="h-[6.5px] w-[6.5px] shrink-0 rounded-full"
          style={{
            backgroundColor:
              stage.accent === '#059669' ? '#34D399' : stage.accent,
          }}
        />
        <span className="ml-[7px] min-w-0 flex-1 truncate text-[11px] font-semibold text-white/90">
          {stage.artifactTitle}
        </span>
        <span className="ml-[6px] shrink-0 rounded-[6px] bg-white/[0.08] px-[6.5px] py-[2px] text-[9.2px] font-bold tracking-[0.4px] text-[#34D399]">
          {stage.statusTag}
        </span>
      </div>

      <div
        className={`mt-2 flex gap-[5px] ${
          isDesktop ? 'no-scrollbar overflow-x-auto' : 'flex-wrap'
        }`}
      >
        {stage.stack.map((tech) => (
          <span
            key={tech}
            className="shrink-0 rounded-[20px] border border-[#E8E9F1] bg-[#F6F7FA] px-[9px] py-1 text-[10.5px] font-semibold whitespace-nowrap text-[#3F3F46]"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};

const PubPackagesBar: React.FC<{ isDesktop: boolean }> = ({ isDesktop }) => {
  const [pubHovered, setPubHovered] = useState(false);

  const pubBadge = (
    <button
      type="button"
      onClick={() => openExternalUrl(PortfolioConst.pubUrl)}
      onMouseEnter={() => setPubHovered(true)}
      onMouseLeave={() => setPubHovered(false)}
      className="flex shrink-0 cursor-pointer items-center gap-[5px] rounded-[20px] px-[9.5px] py-[4.5px] transition-colors duration-150"
      style={{
        backgroundColor: pubHovered ? '#01579B' : '#EFF6FF',
        border: `1px solid ${pubHovered ? '#01579B' : '#BFDBFE'}`,
      }}
    >
      <FlutterLogo size={12.5} />
      <span
        className="text-[10.8px] font-bold"
        style={{ color: pubHovered ? '#FFFFFF' : '#0369A1' }}
      >
        pub.dev
      </span>
    </button>
  );

  if (!isDesktop) {
    return (
      <div className="flex flex-wrap items-center gap-[6px]">
        {pubBadge}
        {pubPackages.map((pkg) => (
          <PackageChip key={pkg} packageName={pkg} />
        ))}
      </div>
    );
  }

  return (
    <div className="no-scrollbar flex h-7 items-center gap-[6px] overflow-x-auto">
      {pubBadge}
      {pubPackages.map((pkg) => (
        <PackageChip key={pkg} packageName={pkg} />
      ))}
    </div>
  );
};

const PackageChip: React.FC<{ packageName: string }> = ({ packageName }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      onClick={() => openExternalUrl(`https://pub.dev/packages/${packageName}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex shrink-0 cursor-pointer items-center gap-1 rounded-[20px] px-[9px] py-[4.5px] transition-all duration-150"
      style={{
        backgroundColor: hovered ? '#F0F7FF' : '#FFFFFF',
        border: `1px solid ${
          hovered ? 'rgba(2, 132, 199, 0.45)' : '#E6E6F0'
        }`,
      }}
    >
      <span
        className="text-[10.6px] font-semibold"
        style={{ color: hovered ? '#0369A1' : '#3F3F46' }}
      >
        {packageName}
      </span>
      <ArrowUpRight
        size={11}
        style={{ color: hovered ? '#0369A1' : '#9CA3AF' }}
      />
    </button>
  );
};
