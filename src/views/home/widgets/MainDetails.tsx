import React, { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  GitBranch,
  GraduationCap,
  Hash,
  MapPin,
  Package,
  Shield,
} from 'lucide-react';
import {
  PortfolioConst,
  hexWithAlpha,
  mixWithWhite,
  openExternalUrl,
} from '../../../core/constants/constants';
import { useAppDispatch, useAppSelector } from '../../../core/store/hooks';
import { setSelectedDetailSection } from '../../../core/store/portfolioSlice';
import { useViewport } from '../../../core/hooks/useViewport';
import { AttachedTabBar } from '../../../core/widgets/AttachedTabBar';
import { CustomContainer } from '../../../core/widgets/CustomContainer';
import { FlutterLogo } from '../../../core/widgets/FlutterLogo';
import { pubPackagesData } from '../../../models/pubPackagesData';

const detailTabs = [
  { label: 'Experience', accent: '#6D28D9' },
  { label: 'Achievements', accent: '#E11D48' },
  { label: 'Skills', accent: '#059669' },
  { label: 'Education', accent: '#D97706' },
];

interface ExperienceItem {
  role: string;
  company: string;
  employmentType: string;
  period: string;
  duration: string;
  location?: string;
  description?: string;
  logo: string;
}

const experiences: ExperienceItem[] = [
  {
    role: 'Forward Deployment Engineer (FDE)',
    company: 'Vijayajalakam',
    employmentType: 'Freelance',
    period: 'Oct 2026 - Present',
    duration: '2 mos',
    location: 'Keralam, India · Remote',
    description:
      'Building multi-tenant ERP software (POS, Accounting, Inventory, HRM & Biometric Payroll), E-Commerce & Flutter platforms.',
    logo: '/assets/experience/vijayajalakam.png',
  },
  {
    role: 'Flutter Developer',
    company: 'SCREL INFO PVT LTD',
    employmentType: 'Full-time',
    period: 'Nov 2023 - Nov 2026',
    duration: '3 yrs 1 mo',
    location: 'Kakkancheri · On-site',
    logo: '/assets/experience/screl.png',
  },
  {
    role: 'Flutter Developer',
    company: 'Futura Labs',
    employmentType: 'Full-time',
    period: 'May 2023 - Nov 2023',
    duration: '7 mos',
    location: 'Palarivattom, Kochi · On-site',
    logo: '/assets/experience/futura.png',
  },
  {
    role: 'Community Manager',
    company: 'Connect Emea',
    employmentType: 'Internship',
    period: 'Dec 2022 - Jul 2023',
    duration: '8 mos',
    logo: '/assets/experience/connect.png',
  },
  {
    role: 'Frontend Developer',
    company: 'TinkerHub EMEA',
    employmentType: 'Internship',
    period: 'Oct 2021 - Jun 2023',
    duration: '1 yr 9 mos',
    location: 'Kondotti, Keralam, India · On-site',
    logo: '/assets/experience/tinkerHub.png',
  },
];

interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  icon: React.ReactNode;
  accent: string;
  isCurrent?: boolean;
}

const educations: EducationItem[] = [
  {
    degree: 'Master of Computer Applications',
    institution: 'Indira Gandhi National Open University (IGNOU)',
    location: 'Kochi, India',
    period: '01/2027',
    icon: <Award size={15} />,
    accent: '#F59E0B',
    isCurrent: true,
  },
  {
    degree: 'Bachelor of Computer Science',
    institution: 'Calicut University',
    location: 'Calicut, Keralam',
    period: '03/2023',
    icon: <GraduationCap size={15} />,
    accent: '#4F46E5',
  },
  {
    degree: 'Higher Secondary Education',
    institution: 'ARNHSS',
    location: 'Chendappuraya, Keralam',
    period: '2018 - 2020',
    icon: <BookOpen size={15} />,
    accent: '#059669',
  },
  {
    degree: 'High School',
    institution: 'ARNHSS',
    location: 'Chendappuraya, Keralam',
    period: '2018',
    icon: <BookOpen size={15} />,
    accent: '#0284C7',
  },
];

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  accent: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Frameworks & Languages',
    icon: <Code2 size={14} />,
    accent: '#4F46E5',
    skills: [
      'Flutter',
      'Dart',
      'C#',
      '.NET',
      'ASP.NET Core',
      'React.js',
      'Node.js',
      'Express.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'SQL',
    ],
  },
  {
    title: 'Architecture & Systems',
    icon: <GitBranch size={14} />,
    accent: '#7C3AED',
    skills: [
      'ERP Software',
      'POS Software',
      'Multi-Tenant SaaS',
      'E-Commerce',
      'Riverpod',
      'Redux Toolkit',
      'Hooks',
      'MVVM',
    ],
  },
  {
    title: 'Backend & Database',
    icon: <Database size={14} />,
    accent: '#059669',
    skills: [
      'MongoDB',
      'SQL Server',
      'MySQL',
      'Entity Framework',
      'SQLite',
      'Firebase (Firestore, Auth)',
      'Hive',
      'RESTful APIs',
      'Socket.io',
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: <Cloud size={14} />,
    accent: '#D97706',
    skills: [
      'AWS (EC2/S3)',
      'DigitalOcean',
      'Vercel',
      'Shorebird',
      'CI/CD',
      'Git',
      'GitHub',
    ],
  },
  {
    title: 'Security & Tooling',
    icon: <Shield size={14} />,
    accent: '#0284C7',
    skills: ['AES-256 Encryption', 'JWT', 'Postman', 'Figma', 'Cloudinary'],
  },
];

const packages = pubPackagesData;

export const MainDetails: React.FC = () => {
  const dispatch = useAppDispatch();
  const selectedDetailSection = useAppSelector(
    (s) => s.portfolio.selectedDetailSection
  );
  const { isMobile } = useViewport();
  const [slideDir, setSlideDir] = useState(1);

  const selectedIdx = Math.max(
    0,
    detailTabs.findIndex((t) => t.label === selectedDetailSection)
  );

  const handleSelect = (nextIdx: number) => {
    if (nextIdx === selectedIdx) return;
    setSlideDir(nextIdx > selectedIdx ? 1 : -1);
    dispatch(setSelectedDetailSection(detailTabs[nextIdx].label));
  };

  return (
    <CustomContainer enableIcon={false}>
      <div style={{ padding: isMobile ? 8 : 18 }}>
        <div className="w-full overflow-hidden rounded-[18px] border border-[#ECECF2] bg-white">
          <AttachedTabBar
            compactBreakpoint={620}
            selectedIndex={selectedIdx}
            items={detailTabs}
            onSelect={handleSelect}
          />
          <div
            key={selectedDetailSection}
            className={
              slideDir > 0 ? 'animate-panel-right' : 'animate-panel-left'
            }
          >
            {selectedDetailSection === 'Experience' && <ExperienceListSection />}
            {selectedDetailSection === 'Skills' && <SkillsSection />}
            {selectedDetailSection === 'Education' && <EducationSection />}
            {selectedDetailSection === 'Achievements' && <AchievementsSection />}
          </div>
        </div>
      </div>
    </CustomContainer>
  );
};

const ExperienceListSection: React.FC = () => {
  const { isMobile } = useViewport();
  return (
    <div
      className="flex flex-col gap-[6px]"
      style={{
        paddingLeft: isMobile ? 10 : 18,
        paddingRight: isMobile ? 10 : 18,
        paddingTop: isMobile ? 12 : 16,
        paddingBottom: isMobile ? 12 : 16,
      }}
    >
      {experiences.map((item, idx) => (
        <ExperienceTile key={`${item.company}-${idx}`} item={item} />
      ))}
    </div>
  );
};

const ExperienceTile: React.FC<{ item: ExperienceItem }> = ({ item }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { isMobile } = useViewport();
  const logoSize = isMobile ? 40 : 44;
  const isFullTime = item.employmentType === 'Full-time';
  const hoverAccent = '#6D28D9';

  const badgeBg = isHovered
    ? isFullTime
      ? '#EDE9FE'
      : '#E0F2FE'
    : '#F4F4F6';
  const badgeText = isHovered
    ? isFullTime
      ? '#5B21B6'
      : '#0369A1'
    : '#55555E';

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex items-center rounded-[14px] py-[10px] transition-all duration-150"
      style={{
        paddingLeft: isMobile ? 10 : 12,
        paddingRight: isMobile ? 10 : 12,
        backgroundColor: isHovered ? '#F7F5FF' : '#FFFFFF',
        border: `1px solid ${
          isHovered ? hexWithAlpha(hoverAccent, 0.24) : '#F1F1F5'
        }`,
      }}
    >
      <div
        className="shrink-0 overflow-hidden rounded-[11px] bg-white transition-colors duration-150"
        style={{
          height: logoSize,
          width: logoSize,
          border: `1px solid ${
            isHovered ? hexWithAlpha(hoverAccent, 0.28) : '#ECECEF'
          }`,
        }}
      >
        <img
          src={item.logo}
          alt={item.company}
          className="h-full w-full object-cover"
        />
      </div>

      <div
        className="min-w-0 flex-1"
        style={{ marginLeft: isMobile ? 10 : 12 }}
      >
        <div className="flex items-center gap-[6px]">
          <span
            className="min-w-0 flex-1 truncate font-semibold"
            style={{
              color: isHovered ? '#141418' : '#1e1e1e',
              fontSize: isMobile ? 13.8 : 14.5,
            }}
          >
            {item.role}
          </span>
          <span
            className="shrink-0 rounded-[20px] py-[3.5px] font-semibold transition-colors duration-150"
            style={{
              paddingLeft: isMobile ? 8 : 9,
              paddingRight: isMobile ? 8 : 9,
              backgroundColor: badgeBg,
              color: badgeText,
              fontSize: isMobile ? 10.5 : 11,
            }}
          >
            {item.employmentType}
          </span>
        </div>

        <div className="mt-[3px] text-[12px] leading-snug">
          <span className="text-[13px] font-medium text-[#3F3F46]">
            {item.company}
          </span>
          <span className="text-[#71717A]">
            {` · ${item.period} · ${item.duration}`}
          </span>
        </div>

        {item.location && (
          <div className="mt-[3px] flex items-center gap-1">
            <MapPin
              size={12}
              className="shrink-0"
              style={{
                color: isHovered ? hexWithAlpha(hoverAccent, 0.75) : '#999999',
              }}
            />
            <span className="truncate text-[11.5px] text-[#71717A]">
              {item.location}
            </span>
          </div>
        )}

        {item.description && (
          <p className="mt-1 text-[12px] leading-[1.4] text-[#52525B]">
            {item.description}
          </p>
        )}
      </div>
    </div>
  );
};

const SkillsSection: React.FC = () => {
  const { isMobile } = useViewport();
  return (
    <div
      className="flex flex-col"
      style={{
        paddingLeft: isMobile ? 12 : 24,
        paddingRight: isMobile ? 12 : 24,
        paddingTop: isMobile ? 14 : 20,
        paddingBottom: isMobile ? 14 : 20,
      }}
    >
      {skillCategories.map((cat, idx) => (
        <React.Fragment key={cat.title}>
          <SkillCategoryRow category={cat} />
          {idx < skillCategories.length - 1 && (
            <div className="my-[11px] h-px w-full bg-[#F2F2F5]" />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

const SkillCategoryRow: React.FC<{ category: SkillCategory }> = ({ category }) => {
  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-2">
        <div
          className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-lg"
          style={{
            backgroundColor: mixWithWhite(category.accent, 0.12),
            color: category.accent,
          }}
        >
          {category.icon}
        </div>
        <span className="min-w-0 flex-1 truncate text-[13.5px] font-semibold text-[#1e1e1e]">
          {category.title}
        </span>
        <span
          className="rounded-[20px] px-2 py-[2.5px] text-[11px] font-semibold"
          style={{
            backgroundColor: mixWithWhite(category.accent, 0.08),
            color: category.accent,
          }}
        >
          {category.skills.length}
        </span>
      </div>

      <div className="mt-[10px] flex flex-wrap gap-[7px]">
        {category.skills.map((skill) => (
          <SkillPill key={skill} label={skill} accent={category.accent} />
        ))}
      </div>
    </div>
  );
};

const SkillPill: React.FC<{ label: string; accent: string }> = ({ label, accent }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="cursor-default rounded-[20px] px-[11px] py-[6px] text-[12px] font-semibold transition-all duration-150"
      style={{
        backgroundColor: hovered ? mixWithWhite(accent, 0.1) : '#F7F7FA',
        border: `1px solid ${hovered ? hexWithAlpha(accent, 0.45) : '#ECECEF'}`,
        color: hovered ? accent : '#3F3F46',
      }}
    >
      {label}
    </span>
  );
};

const EducationSection: React.FC = () => {
  const { isMobile } = useViewport();
  return (
    <div
      className="flex flex-col"
      style={{
        paddingLeft: isMobile ? 10 : 24,
        paddingRight: isMobile ? 10 : 24,
        paddingTop: isMobile ? 14 : 20,
        paddingBottom: isMobile ? 14 : 20,
      }}
    >
      {educations.map((item, idx) => (
        <EducationTimelineTile
          key={`${item.degree}-${idx}`}
          item={item}
          isFirst={idx === 0}
          isLast={idx === educations.length - 1}
        />
      ))}
    </div>
  );
};

const EducationTimelineTile: React.FC<{
  item: EducationItem;
  isFirst: boolean;
  isLast: boolean;
}> = ({ item, isFirst, isLast }) => {
  const [hovered, setHovered] = useState(false);
  const { isMobile } = useViewport();
  const nodeSize = isMobile ? 28 : 32;

  const cardColor = hovered
    ? mixWithWhite(item.accent, 0.07)
    : item.isCurrent
      ? '#FFFCF5'
      : '#FAFAFC';

  const nodeColor =
    hovered || item.isCurrent ? mixWithWhite(item.accent, 0.14) : '#F7F7F9';

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex items-stretch"
    >
      {/* Timeline column */}
      <div
        className="flex shrink-0 flex-col items-center"
        style={{ width: isMobile ? 28 : 34 }}
      >
        <div
          className="h-3 w-[1.5px]"
          style={{ backgroundColor: isFirst ? 'transparent' : '#EAEAEF' }}
        />
        <div
          className="flex shrink-0 items-center justify-center rounded-full transition-colors duration-150"
          style={{
            height: nodeSize,
            width: nodeSize,
            backgroundColor: nodeColor,
            border: `1.2px solid ${
              hovered || item.isCurrent ? hexWithAlpha(item.accent, 0.45) : '#E8E8EE'
            }`,
            color: item.accent,
          }}
        >
          {item.icon}
        </div>
        <div
          className="w-[1.5px] flex-1"
          style={{ backgroundColor: isLast ? 'transparent' : '#EAEAEF' }}
        />
      </div>

      {/* Card */}
      <div
        className="min-w-0 flex-1"
        style={{
          marginLeft: isMobile ? 8 : 12,
          paddingBottom: isLast ? 0 : 12,
        }}
      >
        <div
          className="rounded-[14px] transition-all duration-150"
          style={{
            paddingLeft: isMobile ? 11 : 14,
            paddingRight: isMobile ? 11 : 14,
            paddingTop: isMobile ? 10 : 12,
            paddingBottom: isMobile ? 10 : 12,
            backgroundColor: cardColor,
            border: `1px solid ${
              hovered
                ? hexWithAlpha(item.accent, 0.35)
                : item.isCurrent
                  ? hexWithAlpha(item.accent, 0.24)
                  : '#EEEEF2'
            }`,
          }}
        >
          <div className="flex items-start justify-between gap-[6px]">
            <span
              className="min-w-0 flex-1 font-semibold text-[#1e1e1e]"
              style={{ fontSize: isMobile ? 13.5 : 14 }}
            >
              {item.degree}
            </span>
            <span
              className="inline-flex shrink-0 items-center gap-[5px] rounded-[20px] py-[3px] text-[11px] font-semibold"
              style={{
                paddingLeft: isMobile ? 7 : 9,
                paddingRight: isMobile ? 7 : 9,
                backgroundColor: item.isCurrent
                  ? mixWithWhite(item.accent, 0.12)
                  : '#FFFFFF',
                border: `1px solid ${
                  item.isCurrent ? hexWithAlpha(item.accent, 0.3) : '#E8E8EE'
                }`,
                color: item.isCurrent ? '#B45309' : '#55555E',
              }}
            >
              {item.isCurrent && (
                <span
                  className="h-[6px] w-[6px] rounded-full"
                  style={{ backgroundColor: item.accent }}
                />
              )}
              {item.period}
            </span>
          </div>

          <div className="mt-1 text-[12.8px] font-medium text-[#3F3F46]">
            {item.institution}
          </div>

          <div className="mt-[5px] flex items-center gap-1">
            <MapPin
              size={12}
              className="shrink-0"
              style={{
                color: hovered ? hexWithAlpha(item.accent, 0.8) : '#999999',
              }}
            />
            <span className="truncate text-[11.5px] text-[#71717A]">
              {item.location}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const AchievementsSection: React.FC = () => {
  const { isMobile } = useViewport();
  return (
    <div
      className="flex flex-col gap-[14px]"
      style={{
        paddingLeft: isMobile ? 10 : 24,
        paddingRight: isMobile ? 10 : 24,
        paddingTop: isMobile ? 14 : 20,
        paddingBottom: isMobile ? 14 : 20,
      }}
    >
      <ContributorSpotlightCard />
      <PublishedPackagesCard />
    </div>
  );
};

const ContributorSpotlightCard: React.FC = () => {
  const [hovered, setHovered] = useState(false);
  const { isMobile } = useViewport();

  const acceptedBadge = (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-[20px] border border-[#A7F3D0] bg-[#ECFDF5] px-[9px] py-1 text-[11px] font-semibold text-[#047857]">
      <CheckCircle2 size={12} className="text-[#059669]" />
      Accepted
    </span>
  );

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => openExternalUrl(PortfolioConst.flutterIssueUrl)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          openExternalUrl(PortfolioConst.flutterIssueUrl);
        }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="cursor-pointer rounded-[16px] transition-all duration-150"
      style={{
        padding: isMobile ? 12 : 16,
        background: hovered
          ? 'linear-gradient(135deg, #EFF6FF, #F5EEFF)'
          : 'linear-gradient(135deg, #F8FAFF, #FDFBFE)',
        border: `1px solid ${hovered ? 'rgba(2, 125, 253, 0.4)' : '#E6ECF7'}`,
      }}
    >
      <div className="flex items-center">
        <div
          className="flex shrink-0 items-center justify-center rounded-[11px] border border-[#E4EAF5] bg-white"
          style={{ height: isMobile ? 36 : 40, width: isMobile ? 36 : 40 }}
        >
          <FlutterLogo size={isMobile ? 19 : 21} />
        </div>
        <div
          className="min-w-0 flex-1"
          style={{ marginLeft: isMobile ? 10 : 12 }}
        >
          <div
            className="font-semibold text-[#1e1e1e]"
            style={{ fontSize: isMobile ? 13.8 : 14.5 }}
          >
            Flutter Framework Contributor
          </div>
          <div className="mt-[2px] text-[11.5px] font-medium text-[#999999]">
            flutter/flutter · Open Source
          </div>
        </div>
        {!isMobile && <div className="ml-2">{acceptedBadge}</div>}
      </div>

      <p className="mt-3 text-[12.8px] leading-[1.5] text-[#3F3F46]">
        Authored and proposed feature request #168365 (Conditional Layout Wrapping); officially accepted by the Flutter team.
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {isMobile && acceptedBadge}
        <span className="inline-flex items-center gap-1 rounded-[20px] border border-[#DCE6F7] bg-white px-[10px] py-[5px] text-[11.5px] font-semibold text-[#027DFD]">
          <Hash size={12} />
          Issue #168365
          <ArrowUpRight size={12} />
        </span>
        <span className="rounded-[20px] border border-[#ECECF2] bg-white px-[10px] py-[5px] text-[11.5px] font-medium text-[#55555E]">
          Conditional Layout Wrapping
        </span>
      </div>
    </div>
  );
};

const PublishedPackagesCard: React.FC = () => {
  const [pubHovered, setPubHovered] = useState(false);
  const { isMobile } = useViewport();

  return (
    <div
      className="rounded-[16px] border border-[#EEEEF2] bg-[#FAFAFC]"
      style={{ padding: isMobile ? 12 : 16 }}
    >
      <div className="flex items-center">
        <div
          className="flex shrink-0 items-center justify-center rounded-[11px] border border-[#ECECEF] bg-white"
          style={{ height: isMobile ? 36 : 40, width: isMobile ? 36 : 40 }}
        >
          <img
            src="/assets/icons/dart.png"
            alt="Dart"
            className="h-[22px] w-[22px] object-contain"
          />
        </div>
        <div
          className="min-w-0 flex-1"
          style={{ marginLeft: isMobile ? 10 : 12 }}
        >
          <div
            className="font-semibold text-[#1e1e1e]"
            style={{ fontSize: isMobile ? 13.8 : 14.5 }}
          >
            Published Packages
          </div>
          <div className="mt-[2px] text-[12px] text-[#999999]">
            Creator of {packages.length} open-source Flutter packages on pub.dev
          </div>
        </div>
        <button
          type="button"
          onClick={() => openExternalUrl(PortfolioConst.pubUrl)}
          onMouseEnter={() => setPubHovered(true)}
          onMouseLeave={() => setPubHovered(false)}
          className="ml-2 flex shrink-0 cursor-pointer items-center gap-1 rounded-[20px] py-[5px] text-[11.5px] font-semibold transition-colors duration-150"
          style={{
            paddingLeft: isMobile ? 8 : 10,
            paddingRight: isMobile ? 8 : 10,
            backgroundColor: pubHovered ? '#01579B' : '#FFFFFF',
            border: `1px solid ${pubHovered ? '#01579B' : '#E4E4EC'}`,
            color: pubHovered ? '#FFFFFF' : '#01579B',
          }}
        >
          pub.dev
          <ArrowUpRight size={12} />
        </button>
      </div>

      <div className="mt-[14px] grid grid-cols-1 gap-[10px] sm:grid-cols-2">
        {packages.map((pkg) => (
          <PackageMiniCard
            key={pkg.name}
            packageName={pkg.name}
            version={pkg.version}
            subtitle={pkg.shortSubtitle}
            url={pkg.url}
          />
        ))}
      </div>
    </div>
  );
};

const PackageMiniCard: React.FC<{
  packageName: string;
  version: string;
  subtitle: string;
  url: string;
}> = ({ packageName, version, subtitle, url }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      onClick={() => openExternalUrl(url)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex w-full cursor-pointer items-center rounded-[12px] px-3 py-[10px] text-left transition-all duration-150"
      style={{
        backgroundColor: hovered ? '#F3F8FE' : '#FFFFFF',
        border: `1px solid ${hovered ? 'rgba(1, 87, 155, 0.35)' : '#ECECF1'}`,
      }}
    >
      <div
        className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[7px] transition-colors duration-150"
        style={{
          backgroundColor: hovered ? '#E3F0FC' : '#F4F6FA',
          color: hovered ? '#01579B' : '#55555E',
        }}
      >
        <Package size={13.5} />
      </div>
      <div className="ml-[9px] min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span
            className="truncate text-[12.5px] font-semibold"
            style={{ color: hovered ? '#01579B' : '#1e1e1e' }}
          >
            {packageName}
          </span>
          <span className="shrink-0 rounded-full bg-[#F1F5F9] px-1.5 py-[1px] text-[9.5px] font-semibold text-[#64748B]">
            v{version}
          </span>
        </div>
        <div className="truncate text-[10.8px] text-[#71717A]">{subtitle}</div>
      </div>
      <ArrowUpRight
        size={13}
        className="ml-[6px] shrink-0"
        style={{ color: hovered ? '#01579B' : '#999999' }}
      />
    </button>
  );
};
