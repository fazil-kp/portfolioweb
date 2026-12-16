import React, { useState } from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  MessageSquare,
  Network,
  Package,
  Zap,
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

const INDIGO = '#4F46E5';
const VIOLET = '#7C3AED';
const EMERALD = '#059669';
const SKY = '#0284C7';

export const FdeSpotlightCard: React.FC = () => {
  const { isDesktop, isMobile } = useViewport();

  return (
    <CustomContainer
      enableIcon={false}
      className="overflow-hidden"
      style={{ height: isDesktop ? 490 : undefined }}
    >
      <div
        className="flex h-full flex-col"
        style={{ padding: isMobile ? 16 : 18 }}
      >
        {/* Header */}
        <div className="flex items-center">
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-[12px] border border-[#EAEAF2] bg-white">
            <img
              src="/assets/experience/vijayajalakam.png"
              alt="Vijayajalakam"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="ml-[11px] min-w-0 flex-1">
            <div className="truncate text-[14.5px] font-bold tracking-[-0.2px] text-[#1e1e1e]">
              Forward Deployment Engineer
            </div>
            <div className="mt-[2px] truncate text-[12px] font-medium text-[#71717A]">
              Vijayajalakam · Multi-Tenant ERP Software
            </div>
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-[12px] leading-[1.45] text-[#52525B]">
          Building ERP &amp; POS software, e-commerce &amp; multi-tenant SaaS across Flutter, MERN &amp; .NET.
        </p>

        {/* Micro Pills */}
        <div className="mt-3 grid grid-cols-2 gap-[6px] sm:grid-cols-4">
          {['ERP', 'POS', 'E-Commerce', 'Multi-Tenant'].map((label) => (
            <div
              key={label}
              className="flex items-center justify-center truncate rounded-[10px] border border-[#EAEAF2] bg-white px-[4px] py-[5.5px] text-[10.4px] font-semibold text-[#1e1e1e]"
            >
              {label}
            </div>
          ))}
        </div>

        {/* Highlights 2x2 Grid */}
        <div
          className={`mt-[14px] grid grid-cols-2 gap-[10px] ${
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
            value="4 Libs"
            label="pub.dev Packages"
            icon={<Package size={14} />}
            accent={INDIGO}
            onTap={() => openExternalUrl(PortfolioConst.pubUrl)}
          />
          <ImpactMiniTile
            value="ERP & SaaS"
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
        <div className="mt-[14px] flex items-center gap-2">
          <PrimaryActionButton
            label="Let's Build Together"
            icon={<MessageSquare size={14.5} />}
            onTap={() => WhatsAppLauncher.launch()}
          />
          <SecondaryIconButton
            title="Visit Vijayajalakam"
            icon={<ArrowUpRight size={16} />}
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
      className={`flex flex-col justify-center rounded-[15px] p-[11px] transition-all duration-150 ${
        onTap ? 'cursor-pointer' : ''
      }`}
      style={{
        backgroundColor: hovered ? mixWithWhite(accent, 0.045) : '#FFFFFF',
        border: `1px solid ${hovered ? hexWithAlpha(accent, 0.42) : '#EAEAF2'}`,
      }}
    >
      <div className="flex items-center justify-between">
        <div
          className="flex h-[26px] w-[26px] items-center justify-center rounded-[8px]"
          style={{
            backgroundColor: mixWithWhite(accent, 0.11),
            border: `1px solid ${hexWithAlpha(accent, 0.18)}`,
            color: accent,
          }}
        >
          {icon}
        </div>
        {onTap && (
          <ArrowUpRight
            size={13.5}
            style={{ color: hovered ? accent : '#9CA3AF' }}
          />
        )}
      </div>
      <div className="mt-[10px] truncate text-[13.8px] font-bold tracking-[-0.2px] text-[#1e1e1e]">
        {value}
      </div>
      <div className="mt-[2px] truncate text-[10.8px] font-medium text-[#71717A]">
        {label}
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
      className="flex h-10 flex-1 cursor-pointer items-center justify-center gap-[7px] rounded-[13px] px-[14px] text-white transition-colors duration-150"
      style={{
        backgroundColor: hovered ? '#27272A' : '#18181B',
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
      className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[13px] transition-all duration-150"
      style={{
        backgroundColor: hovered ? '#EEF2FF' : '#FFFFFF',
        border: `1px solid ${hovered ? 'rgba(79, 70, 229, 0.4)' : '#EAEAF2'}`,
        color: hovered ? '#4F46E5' : '#1e1e1e',
      }}
    >
      {icon}
    </button>
  );
};
