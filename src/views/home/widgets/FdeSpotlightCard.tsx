import React, { useState } from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  Mail,
  Network,
  Package,
  Zap,
} from 'lucide-react';
import {
  PortfolioConst,
  hexWithAlpha,
  mixWithWhite,
  openExternalUrl,
  openGmailCompose,
} from '../../../core/constants/constants';
import { useViewport } from '../../../core/hooks/useViewport';
import { CustomContainer } from '../../../core/widgets/CustomContainer';
import { pubPackagesData } from '../../../models/pubPackagesData';

const INDIGO = '#4F46E5';
const VIOLET = '#7C3AED';
const EMERALD = '#059669';
const SKY = '#0284C7';

const focusTags = ['ERP', 'POS', 'E-Commerce', 'Multi-Tenant'];

export const FdeSpotlightCard: React.FC = () => {
  const { isDesktop, isMobile } = useViewport();

  return (
    <CustomContainer
      enableIcon={false}
      className="overflow-hidden"
      style={{
        height: isDesktop ? 490 : undefined,
        boxShadow: 'none',
      }}
    >
      <div
        className="flex h-full flex-col justify-between"
        style={{ padding: isMobile ? 16 : 20 }}
      >
        {/* Top Identity + Summary + Tags */}
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-[#E8E8F0] bg-white">
              <img
                src="/assets/experience/vijayajalakam.png"
                alt="Vijayajalakam"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[14.5px] font-bold tracking-[-0.2px] text-[#18181B]">
                Forward Deployment Engineer
              </div>
              <div className="mt-[2px] truncate text-[12px] font-medium text-[#71717A]">
                Vijayajalakam · Multi-Tenant ERP
              </div>
            </div>
          </div>

          <p className="mt-3 text-[12.2px] leading-[1.5] text-[#52525B]">
            Building ERP &amp; POS software, e-commerce, and multi-tenant SaaS
            across Flutter, MERN &amp; .NET.
          </p>

          {/* Smooth Natural-Width Pills */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {focusTags.map((label) => (
              <span
                key={label}
                className="rounded-full border border-[#E6E6EF] bg-white px-2.5 py-[4px] text-[10.8px] font-semibold text-[#3F3F46]"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Highlights 2x2 Grid (Flat, Smooth, Zero Shadows) */}
        <div
          className={`mt-3.5 grid grid-cols-2 gap-2.5 ${
            isDesktop ? 'flex-1 grid-rows-2' : ''
          }`}
        >
          <ImpactMiniTile
            value="3+ Yrs"
            label="Flutter & Dart"
            icon={<Zap size={14} />}
            accent={SKY}
          />
          <ImpactMiniTile
            value={`${pubPackagesData.length} Libs`}
            label="pub.dev Packages"
            icon={<Package size={14} />}
            accent={INDIGO}
            onTap={() => openExternalUrl(PortfolioConst.pubUrl)}
          />
          <ImpactMiniTile
            value="ERP & POS"
            label="Multi-Tenant · E-Com"
            icon={<Network size={14} />}
            accent={VIOLET}
          />
          <ImpactMiniTile
            value="Accepted"
            label="Flutter #168365"
            icon={<BadgeCheck size={14} />}
            accent={EMERALD}
            onTap={() => openExternalUrl(PortfolioConst.flutterIssueUrl)}
          />
        </div>

        {/* Bottom CTA Row */}
        <div className="mt-3.5 flex items-center gap-2">
          <PrimaryActionButton
            label="Let's Build Together"
            icon={<Mail size={14.5} />}
            onTap={() => openGmailCompose()}
          />
          <SecondaryIconButton
            title="Open Vijayajalakam"
            icon={<ArrowUpRight size={15.5} />}
            onTap={() => openExternalUrl(PortfolioConst.vijayajalakamAdminUrl)}
          />
        </div>
      </div>
    </CustomContainer>
  );
};

const ImpactMiniTile: React.FC<{
  value: string;
  label: string;
  icon: React.ReactNode;
  accent: string;
  onTap?: () => void;
}> = ({ value, label, icon, accent, onTap }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      role={onTap ? 'button' : undefined}
      tabIndex={onTap ? 0 : undefined}
      onClick={onTap}
      onKeyDown={
        onTap
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') onTap();
            }
          : undefined
      }
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`flex flex-col justify-between rounded-[14px] px-3 py-2.5 transition-colors duration-200 ${
        onTap ? 'cursor-pointer' : ''
      }`}
      style={{
        backgroundColor: hovered ? mixWithWhite(accent, 0.05) : '#FFFFFF',
        border: `1px solid ${
          hovered ? hexWithAlpha(accent, 0.35) : '#EBEBF2'
        }`,
        boxShadow: 'none',
      }}
    >
      <div className="flex items-center justify-between">
        <div
          className="flex h-7 w-7 items-center justify-center rounded-[9px]"
          style={{
            backgroundColor: mixWithWhite(accent, 0.1),
            color: accent,
          }}
        >
          {icon}
        </div>
        {onTap && (
          <ArrowUpRight
            size={13.5}
            className="transition-colors duration-200"
            style={{ color: hovered ? accent : '#A1A1AA' }}
          />
        )}
      </div>
      <div className="mt-2">
        <div className="truncate text-[13.5px] font-bold tracking-[-0.2px] text-[#18181B]">
          {value}
        </div>
        <div className="mt-[1px] truncate text-[10.8px] font-medium text-[#71717A]">
          {label}
        </div>
      </div>
    </div>
  );
};

const PrimaryActionButton: React.FC<{
  label: string;
  icon: React.ReactNode;
  onTap: () => void;
}> = ({ label, icon, onTap }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      onClick={onTap}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[13px] px-4 text-white transition-colors duration-200"
      style={{
        backgroundColor: hovered ? '#27272A' : '#18181B',
        boxShadow: 'none',
      }}
    >
      {icon}
      <span className="truncate text-[12.2px] font-semibold">{label}</span>
    </button>
  );
};

const SecondaryIconButton: React.FC<{
  title: string;
  icon: React.ReactNode;
  onTap: () => void;
}> = ({ title, icon, onTap }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      title={title}
      onClick={onTap}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[13px] transition-colors duration-200"
      style={{
        backgroundColor: hovered ? mixWithWhite(INDIGO, 0.08) : '#FFFFFF',
        border: `1px solid ${
          hovered ? hexWithAlpha(INDIGO, 0.35) : '#E8E8F0'
        }`,
        color: hovered ? INDIGO : '#18181B',
        boxShadow: 'none',
      }}
    >
      {icon}
    </button>
  );
};
