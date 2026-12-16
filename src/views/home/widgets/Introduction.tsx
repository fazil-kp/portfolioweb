import React, { useState } from 'react';
import { PortfolioConst, openExternalUrl } from '../../../core/constants/constants';
import { useViewport } from '../../../core/hooks/useViewport';
import { CustomContainer } from '../../../core/widgets/CustomContainer';

const introTexts = [
  'i build experiences.',
  'i specialize in ERP software, POS software, e-commerce platforms, and multi-tenant SaaS.',
  'i think technology should feel human.',
  "i believe great design doesn't just look good — it works better, moves smoother, and solves real problems.",
  'i believe the code you write is as important as the features you leave out.',
  'i build things that make other things easier. faster. cleaner.',
  'i aim to build fewer, but smarter things.',
  'the kind of things people remember using. the kind they come back to.',
  'less clutter. more clarity.',
];

export const Introduction: React.FC = () => {
  const { isMobile } = useViewport();

  return (
    <CustomContainer enableIcon={false}>
      <div
        style={{
          paddingLeft: isMobile ? 20 : 32,
          paddingRight: isMobile ? 20 : 32,
          paddingTop: isMobile ? 24 : 38,
          paddingBottom: isMobile ? 24 : 38,
        }}
      >
        {/* Header section */}
        {isMobile ? (
          <div className="flex flex-col">
            <h1 className="text-[26px] leading-[1.15] font-bold tracking-[-0.5px] text-[#1e1e1e]">
              Fazil KP
            </h1>
            <p className="mt-1 text-[17px] font-medium tracking-[-0.2px] text-[#71717A]">
              Software Engineer
            </p>
          </div>
        ) : (
          <h1 className="text-[32px] leading-[1.2] tracking-[-0.5px]">
            <span className="font-bold text-[#1e1e1e]">Fazil KP </span>
            <span className="font-medium tracking-[-0.4px] text-[#8A8A94]">
              Software Engineer
            </span>
          </h1>
        )}

        <div className="flex flex-wrap gap-2" style={{ marginTop: isMobile ? 14 : 16 }}>
          <SummaryBadge
            isMobile={isMobile}
            labelWidget={
              <span
                className="font-semibold tracking-[-0.1px] text-[#1e1e1e]"
                style={{ fontSize: isMobile ? 11.8 : 12.5 }}
              >
                Forward Deployment Engineer
              </span>
            }
            trailing={<MicroTag label="FDE" color="#4F46E5" />}
          />

          <SummaryBadge
            isMobile={isMobile}
            labelWidget={
              <span
                className="font-bold tracking-[0.65px] text-[#1e1e1e]"
                style={{ fontSize: isMobile ? 11.4 : 12 }}
              >
                <span>FLUTTER</span>
                <span className="font-normal tracking-normal text-[#D0D5DD]">
                  {'  |  '}
                </span>
                <span>MERN</span>
                <span className="font-normal tracking-normal text-[#D0D5DD]">
                  {'  |  '}
                </span>
                <span>.NET</span>
              </span>
            }
          />

          <SummaryBadge
            isMobile={isMobile}
            hoverFillColor="#F2F7FF"
            onTap={() => openExternalUrl(PortfolioConst.flutterIssueUrl)}
            labelWidget={
              <span
                className="font-semibold tracking-[-0.1px] text-[#1e1e1e]"
                style={{ fontSize: isMobile ? 11.8 : 12.5 }}
              >
                Official Flutter Contributor
              </span>
            }
            trailing={<MicroTag label="#168365 ↗" color="#027DFD" />}
          />

          <SummaryBadge
            isMobile={isMobile}
            labelWidget={
              <span
                className="font-semibold tracking-[-0.1px] text-[#1e1e1e]"
                style={{ fontSize: isMobile ? 11.8 : 12.5 }}
              >
                ERP · POS Software · E-Commerce · Multi-Tenant
              </span>
            }
          />
        </div>

        <div
          className="h-px w-full bg-[#EBEBEF]"
          style={{ marginTop: isMobile ? 18 : 22, marginBottom: isMobile ? 18 : 22 }}
        />

        <div
          className="flex flex-col"
          style={{ gap: isMobile ? 14 : 22 }}
        >
          {introTexts.map((line, i) => {
            const isLast = i === introTexts.length - 1;
            return (
              <p
                key={i}
                className="leading-[1.55]"
                style={{
                  color: isLast ? '#1e1e1e' : '#52525B',
                  fontSize: isMobile ? 15 : 17.5,
                  fontWeight: isLast ? 500 : 400,
                }}
              >
                {line}
              </p>
            );
          })}
        </div>
      </div>
    </CustomContainer>
  );
};

const MicroTag: React.FC<{ label: string; color: string }> = ({ label, color }) => (
  <span
    className="rounded-[6px] px-[6px] py-[2px] text-[10.5px] leading-[1.2] font-bold tracking-[0.25px]"
    style={{
      color,
      backgroundColor: `${color}14`,
    }}
  >
    {label}
  </span>
);

const SummaryBadge: React.FC<{
  labelWidget: React.ReactNode;
  trailing?: React.ReactNode;
  hoverFillColor?: string;
  onTap?: () => void;
  isMobile: boolean;
}> = ({ labelWidget, trailing, hoverFillColor, onTap, isMobile }) => {
  const [isHovered, setIsHovered] = useState(false);
  const bg = isHovered && hoverFillColor ? hoverFillColor : '#FFFFFF';

  const content = (
    <div
      className="inline-flex items-center rounded-[12px] transition-colors duration-150"
      style={{
        backgroundColor: bg,
        paddingLeft: isMobile ? 10 : 12,
        paddingRight: isMobile ? 10 : 12,
        paddingTop: isMobile ? 6.5 : 7.5,
        paddingBottom: isMobile ? 6.5 : 7.5,
      }}
    >
      {labelWidget}
      {trailing && <span className="ml-[7px] inline-flex items-center">{trailing}</span>}
    </div>
  );

  if (!onTap) return content;

  return (
    <button
      type="button"
      onClick={onTap}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="cursor-pointer text-left"
    >
      {content}
    </button>
  );
};
