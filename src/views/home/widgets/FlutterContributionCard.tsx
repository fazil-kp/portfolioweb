import React, { useState } from 'react';
import {
  BarChart2,
  BookOpen,
  ExternalLink,
  MessageCircle,
  Repeat2,
  Sparkles,
  X,
} from 'lucide-react';
import { PortfolioConst, openExternalUrl } from '../../../core/constants/constants';
import { useAppDispatch, useAppSelector } from '../../../core/store/hooks';
import { toggleLike } from '../../../core/store/portfolioSlice';
import { SoundHelper } from '../../../core/helpers/soundHelper';
import { useViewport } from '../../../core/hooks/useViewport';
import { CustomContainer } from '../../../core/widgets/CustomContainer';
import { FlutterLogo } from '../../../core/widgets/FlutterLogo';
import {
  MacCodeWindow,
  PostActionPillButton,
  PostBulletSectionCard,
  PostLikeButton,
  PostStatPill,
} from '../../../core/widgets/PostUiWidgets';

const POST_ID = 'flutter_enabled_proposal';
const INITIAL_LIKES = 137;
const FLUTTER_BLUE = '#027DFD';
const PINK_ACCENT = '#F472B6';

const cleanEnabledCode = `SingleChildScrollView(
  enabled: isDesktop, // Scroll only on desktop
  child: MyWidget(),
)

Center(
  enabled: isPortrait, // Center only in portrait mode
  child: MyWidget(),
)

Expanded(
  enabled: isMobile, // Expand only on mobile
  flex: 1,
  child: MyWidget(),
)`;

const normalTernaryCode = `isDesktop
  ? SingleChildScrollView(child: MyWidget())
  : MyWidget(),

isPortrait
  ? Center(child: MyWidget())
  : MyWidget(),

isMobile
  ? Expanded(flex: 1, child: MyWidget())
  : MyWidget(),`;

const whyItMatters = [
  'Reduce boilerplate and nested ternary conditions',
  'Make responsive layout code more declarative and readable',
  'Maintain consistent UI across devices and orientations',
  'Encourage reusable, scalable UI patterns',
  'Improve developer productivity and code maintainability',
];

export const FlutterContributionCard: React.FC = () => {
  const dispatch = useAppDispatch();
  const likedPostIds = useAppSelector((s) => s.portfolio.likedPostIds);
  const [showCleanWay, setShowCleanWay] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { isMobile, isDesktop, width } = useViewport();

  const isLiked = likedPostIds.includes(POST_ID);
  const likeCount = INITIAL_LIKES + (isLiked ? 1 : 0);
  const isCompactLayout = isMobile || width < 1050;

  return (
    <>
      <CustomContainer
        enableIcon={false}
        style={{
          height: isDesktop ? 690 : undefined,
          padding: isCompactLayout ? 12 : 18,
        }}
        className="flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center">
          <span className="min-w-0 flex-1 truncate text-[15px] font-bold tracking-[-0.2px] text-[#1e1e1e]">
            Flutter Core Feature
          </span>
          <div className="ml-2 flex shrink-0 items-center gap-[5px] rounded-[20px] border border-[#A7F3D0] bg-[#ECFDF5] px-[9px] py-[4.5px]">
            <span className="animate-dot-pulse h-[6.5px] w-[6.5px] rounded-full bg-[#059669]" />
            <span className="text-[10.8px] font-bold text-[#047857]">
              Accepted · #168365
            </span>
          </div>
        </div>

        {/* Hero Dark Banner */}
        <div
          className="relative mt-3 w-full overflow-hidden rounded-[18px] border border-[#1F2438]"
          style={{
            background:
              'linear-gradient(135deg, #0B0D18 0%, #14182B 50%, #090B14 100%)',
          }}
        >
          <div
            className="pointer-events-none absolute -top-[45px] -right-[35px] h-[150px] w-[150px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(244, 114, 182, 0.2) 0%, rgba(244, 114, 182, 0) 70%)',
            }}
          />

          <div
            className="relative z-10"
            style={{ padding: isMobile ? 14 : 16 }}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="truncate rounded-[20px] px-[8.5px] py-[3.5px] text-[10.5px] font-semibold text-[#93C5FD]"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                }}
              >
                flutter/flutter · Proposal
              </span>
              <img
                src="/assets/images/fazil.jpg"
                alt="Fazil KP"
                className="h-6 w-6 shrink-0 rounded-full object-cover"
              />
            </div>

            <h3
              className="mt-3 leading-[1.15] font-black tracking-[-0.5px] text-white"
              style={{ fontSize: isCompactLayout ? 18 : 21 }}
            >
              What If Widgets Had an{' '}
              <span style={{ color: PINK_ACCENT }}>enabled</span> Parameter?
            </h3>

            <p className="mt-[7px] line-clamp-2 text-[11.8px] leading-[1.4] text-[#CBD5E1]">
              Conditionally wrap SingleChildScrollView, Center, or Expanded declaratively — no nested ternary clutter.
            </p>
          </div>
        </div>

        {/* Lower White Card */}
        <div
          className={`mt-3 flex w-full flex-col rounded-[18px] border border-[#ECECF2] bg-white ${
            isDesktop ? 'min-h-0 flex-1' : ''
          }`}
          style={{ padding: isCompactLayout ? 10 : 14 }}
        >
          {/* Toggle Pill */}
          <div className="grid grid-cols-2 rounded-[12px] border border-[#ECECF2] bg-[#F5F5F9] p-[3px]">
            <ComparisonTabButton
              label="Clean with enabled"
              dotColor="#10B981"
              isSelected={showCleanWay}
              onTap={() => setShowCleanWay(true)}
            />
            <ComparisonTabButton
              label="Normal Way"
              dotColor="#EF4444"
              isSelected={!showCleanWay}
              onTap={() => setShowCleanWay(false)}
            />
          </div>

          {/* Code Window */}
          <div
            className={`mt-[10px] ${
              isDesktop ? 'min-h-0 flex-1' : 'h-[215px]'
            }`}
          >
            <MacCodeWindow
              key={showCleanWay ? 'clean' : 'ternary'}
              title={
                showCleanWay
                  ? 'clean_with_enabled.dart'
                  : 'normal_ternary_way.dart'
              }
              code={showCleanWay ? cleanEnabledCode : normalTernaryCode}
              showCopy={showCleanWay}
            />
          </div>

          {/* Highlight Chips */}
          <div className="mt-[10px] flex flex-wrap gap-[6px]">
            {[
              'SingleChildScrollView',
              'Center',
              'Expanded',
              'Zero Ternaries',
            ].map((label) => (
              <span
                key={label}
                className="rounded-[20px] border border-[#ECECEF] bg-[#F7F7FA] px-[9px] py-[4.5px] text-[10.8px] font-semibold text-[#3F3F46]"
              >
                {label}
              </span>
            ))}
          </div>

          <div className="my-3 h-px w-full bg-[#F1F1F5]" />

          {/* Stats */}
          <div className="flex flex-wrap items-center gap-[6px]">
            <PostLikeButton
              isLiked={isLiked}
              count={likeCount}
              onTap={() => dispatch(toggleLike(POST_ID))}
            />
            <PostStatPill icon={<MessageCircle size={12.5} />} label="5" />
            <PostStatPill icon={<Repeat2 size={12.5} />} label="8" />
            <PostStatPill icon={<BarChart2 size={12.5} />} label="9.8K views" />
          </div>

          {/* Bottom Actions */}
          <div className="mt-[10px] flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11.2px] font-medium text-[#71717A]">
              Conditional Layout Wrapping
            </span>
            <div className="flex flex-wrap items-center gap-[6px]">
              <PostActionPillButton
                icon={<ExternalLink size={13} />}
                label="Issue #168365"
                accent="#18181B"
                filled={false}
                onTap={() => openExternalUrl(PortfolioConst.flutterIssueUrl)}
              />
              <PostActionPillButton
                icon={<BookOpen size={13} />}
                label="Full Proposal"
                accent={FLUTTER_BLUE}
                filled={true}
                onTap={() => {
                  SoundHelper.play('sounds/tap2.mp3');
                  setDialogOpen(true);
                }}
              />
            </div>
          </div>
        </div>
      </CustomContainer>

      {dialogOpen && (
        <ContributionProposalDialog onClose={() => setDialogOpen(false)} />
      )}
    </>
  );
};

const ComparisonTabButton: React.FC<{
  label: string;
  dotColor: string;
  isSelected: boolean;
  onTap: () => void;
}> = ({ label, dotColor, isSelected, onTap }) => (
  <button
    type="button"
    onClick={onTap}
    className="flex cursor-pointer items-center justify-center gap-[6px] rounded-[9px] px-2 py-[6.5px] transition-all duration-150"
    style={{
      backgroundColor: isSelected ? '#FFFFFF' : 'transparent',
      boxShadow: isSelected ? '0 1px 6px rgba(0, 0, 0, 0.05)' : 'none',
    }}
  >
    <span
      className="h-[7px] w-[7px] shrink-0 rounded-full"
      style={{ backgroundColor: dotColor }}
    />
    <span
      className="truncate text-[11.2px]"
      style={{
        color: isSelected ? '#1e1e1e' : '#71717A',
        fontWeight: isSelected ? 700 : 500,
      }}
    >
      {label}
    </span>
  </button>
);

const ContributionProposalDialog: React.FC<{ onClose: () => void }> = ({
  onClose,
}) => {
  const dispatch = useAppDispatch();
  const likedPostIds = useAppSelector((s) => s.portfolio.likedPostIds);
  const { isMobile } = useViewport();
  const isLiked = likedPostIds.includes(POST_ID);
  const likeCount = INITIAL_LIKES + (isLiked ? 1 : 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-3 backdrop-blur-[2px] sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-fade-in-up flex max-h-[88vh] w-full max-w-[680px] flex-col overflow-hidden rounded-[24px] border border-[#E6E6EF] bg-white"
        style={{ boxShadow: '0 14px 30px rgba(0, 0, 0, 0.16)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-5 pt-4 pr-[14px] pb-[14px]">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] border border-[#DCE6F7] bg-[#EFF6FF]">
            <FlutterLogo size={20} />
          </div>
          <div className="ml-[10px] min-w-0 flex-1">
            <div className="truncate text-[14px] font-bold text-[#1e1e1e]">
              Flutter Core Feature Request
            </div>
            <div className="truncate text-[11.5px] font-semibold text-[#047857]">
              flutter/flutter · Issue #168365 · Accepted
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#52525B] hover:bg-[#F4F4F6]"
          >
            <X size={20} />
          </button>
        </div>

        <div className="h-px w-full bg-[#F1F1F5]" />

        <div
          className="flex-1 overflow-y-auto"
          style={{ padding: isMobile ? 16 : 22 }}
        >
          <h3
            className="font-extrabold tracking-[-0.3px] text-[#1e1e1e]"
            style={{ fontSize: isMobile ? 18 : 20 }}
          >
            What If Widgets Had an enabled Parameter?
          </h3>
          <p className="mt-2 text-[13px] leading-[1.55] text-[#3F3F46]">
            When building responsive apps, we often conditionally wrap widgets like Center, Expanded, and SingleChildScrollView based on screen size or orientation. Adding an enabled parameter keeps conditional layouts declarative and clean.
          </p>

          <div className="mt-4 h-[210px]">
            <MacCodeWindow
              title="clean_with_enabled.dart"
              code={cleanEnabledCode}
              showCopy={true}
            />
          </div>

          <div className="mt-3 h-[175px]">
            <MacCodeWindow
              title="normal_ternary_way.dart"
              code={normalTernaryCode}
            />
          </div>

          <div className="mt-4">
            <PostBulletSectionCard
              title="Why This Matters"
              icon={<Sparkles size={14} />}
              accent={FLUTTER_BLUE}
              items={whyItMatters}
            />
          </div>
        </div>

        <div className="h-px w-full bg-[#F1F1F5]" />

        <div className="flex flex-wrap items-center justify-between gap-2 px-[18px] pt-3 pb-[14px]">
          <div className="flex items-center gap-2">
            <PostLikeButton
              isLiked={isLiked}
              count={likeCount}
              onTap={() => dispatch(toggleLike(POST_ID))}
            />
            <PostStatPill
              icon={<MessageCircle size={12.5} />}
              label="5 comments"
            />
          </div>
          <PostActionPillButton
            icon={<ExternalLink size={13} />}
            label="View Issue #168365"
            accent={FLUTTER_BLUE}
            filled={true}
            onTap={() => openExternalUrl(PortfolioConst.flutterIssueUrl)}
          />
        </div>
      </div>
    </div>
  );
};
