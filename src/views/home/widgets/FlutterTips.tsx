import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart2,
  BookOpen,
  Brain,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Lightbulb,
  MessageCircle,
  Repeat2,
  X,
} from 'lucide-react';
import {
  hexWithAlpha,
  mixWithWhite,
  openExternalUrl,
} from '../../../core/constants/constants';
import { useAppDispatch, useAppSelector } from '../../../core/store/hooks';
import {
  setSelectedFlutterTipIndex,
  toggleLike,
} from '../../../core/store/portfolioSlice';
import { SoundHelper } from '../../../core/helpers/soundHelper';
import { useViewport } from '../../../core/hooks/useViewport';
import { AttachedTabBar } from '../../../core/widgets/AttachedTabBar';
import { CustomContainer } from '../../../core/widgets/CustomContainer';
import {
  MacCodeWindow,
  PostActionPillButton,
  PostBulletSectionCard,
  PostLikeButton,
  PostStatPill,
} from '../../../core/widgets/PostUiWidgets';
import {
  type FlutterTipPost,
  type FlutterTipSlide,
  flutterTipPosts,
} from '../../../models/flutterTipPost';

export const FlutterTips: React.FC = () => {
  const dispatch = useAppDispatch();
  const selectedFlutterTipIndex = useAppSelector(
    (s) => s.portfolio.selectedFlutterTipIndex
  );
  const likedPostIds = useAppSelector((s) => s.portfolio.likedPostIds);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [readerPost, setReaderPost] = useState<FlutterTipPost | null>(null);
  const { isMobile, isDesktop } = useViewport();

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStartX = useRef<number | null>(null);
  const lastWheelAt = useRef(0);

  const safeIndex = Math.min(
    Math.max(selectedFlutterTipIndex, 0),
    flutterTipPosts.length - 1
  );
  const post = flutterTipPosts[safeIndex];
  const isLiked = likedPostIds.includes(post.id);
  const activeSlideIndex = Math.min(
    Math.max(currentSlide, 0),
    post.slides.length - 1
  );

  const goToSlide = (idx: number) => {
    if (idx < 0 || idx >= post.slides.length) return;
    setCurrentSlide(idx);
  };

  const handleCarouselWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const dx = e.deltaX;
    const dy = e.deltaY;
    if (Math.abs(dx) <= Math.abs(dy) || Math.abs(dx) < 12) return;

    const now = Date.now();
    if (now - lastWheelAt.current < 320) return;
    lastWheelAt.current = now;

    if (dx > 0 && activeSlideIndex < post.slides.length - 1) {
      goToSlide(activeSlideIndex + 1);
    } else if (dx < 0 && activeSlideIndex > 0) {
      goToSlide(activeSlideIndex - 1);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartX.current = e.clientX;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartX.current === null) return;
    const raw = e.clientX - dragStartX.current;
    const atStartEdge = activeSlideIndex === 0 && raw > 0;
    const atEndEdge = activeSlideIndex === post.slides.length - 1 && raw < 0;
    setDragOffset(atStartEdge || atEndEdge ? raw * 0.25 : raw);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    const width = carouselRef.current?.clientWidth || 300;
    const threshold = Math.min(48, width * 0.16);
    if (dragOffset < -threshold && activeSlideIndex < post.slides.length - 1) {
      goToSlide(activeSlideIndex + 1);
    } else if (dragOffset > threshold && activeSlideIndex > 0) {
      goToSlide(activeSlideIndex - 1);
    }
    dragStartX.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  const openReaderDialog = (targetPost: FlutterTipPost) => {
    SoundHelper.play('sounds/tap2.mp3');
    setReaderPost(targetPost);
  };

  return (
    <>
      <CustomContainer
        enableIcon={false}
        style={{
          height: isDesktop ? 690 : undefined,
          padding: isMobile ? 12 : 18,
        }}
        className="flex flex-col"
      >
        {/* Header Row */}
        <div className="flex items-center">
          <span className="min-w-0 flex-1 truncate text-[15px] font-bold tracking-[-0.2px] text-[#1e1e1e]">
            Flutter Posts &amp; Tips
          </span>
          <span className="ml-2 shrink-0 rounded-[20px] border border-[#E6E6EF] bg-white px-[9px] py-[4.5px] text-[11px] font-semibold text-[#52525B]">
            {flutterTipPosts.length} Posts
          </span>
          <HeaderExpandChip onTap={() => openReaderDialog(post)} />
        </div>

        {/* Inner White Card */}
        <div
          className={`mt-3 flex w-full flex-col overflow-hidden rounded-[18px] border border-[#ECECF2] bg-white ${
            isDesktop ? 'min-h-0 flex-1' : ''
          }`}
        >
          <AttachedTabBar
            compactBreakpoint={500}
            selectedIndex={safeIndex}
            items={flutterTipPosts.map((tip) => ({
              label: tip.shortTitle,
              accent: tip.accent,
            }))}
            onSelect={(idx) => {
              if (idx === safeIndex) return;
              dispatch(setSelectedFlutterTipIndex(idx));
              setCurrentSlide(0);
            }}
          />

          <div
            className={`flex flex-col ${isDesktop ? 'min-h-0 flex-1' : ''}`}
            style={{ padding: isMobile ? 12 : 14 }}
          >
            {/* Title + Slide Counter */}
            <div className="flex items-start gap-2">
              <h3
                className="line-clamp-2 min-w-0 flex-1 leading-[1.25] font-bold tracking-[-0.25px] text-[#1e1e1e]"
                style={{ fontSize: isMobile ? 14 : 15 }}
              >
                {post.title}
              </h3>
              <span
                className="shrink-0 rounded-[20px] px-[9px] py-1 text-[10.8px] font-bold tabular-nums"
                style={{
                  backgroundColor: mixWithWhite(post.accent, 0.1),
                  color: post.accent,
                }}
              >
                {activeSlideIndex + 1}/{post.slides.length}
              </span>
            </div>

            <p className="mt-[5px] line-clamp-2 text-[12px] leading-[1.45] text-[#52525B]">
              {post.summary}
            </p>

            {/* Slide Tabs Bar */}
            <div className="mt-3">
              <SlideTabsBar
                slides={post.slides}
                activeIndex={activeSlideIndex}
                accent={post.accent}
                onSelectSlide={goToSlide}
              />
            </div>

            {/* Slide Carousel Viewport */}
            <div
              ref={carouselRef}
              onWheel={handleCarouselWheel}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onMouseLeave={() => {
                if (isDragging) handlePointerUp();
              }}
              className={`relative mt-[10px] overflow-hidden rounded-[16px] select-none ${
                isDesktop ? 'min-h-0 flex-1' : 'h-[316px]'
              }`}
              style={{
                cursor: isDragging ? 'grabbing' : 'grab',
                touchAction: 'pan-y',
              }}
            >
              <div
                className="flex h-full w-full"
                style={{
                  transform: `translate3d(calc(-${activeSlideIndex * 100}% + ${dragOffset}px), 0, 0)`,
                  transition: isDragging
                    ? 'none'
                    : 'transform 280ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                }}
              >
                {post.slides.map((slide, idx) => (
                  <div key={`${post.id}-${idx}`} className="h-full w-full shrink-0">
                    {slide.type === 'cover' ? (
                      <CoverSlideCard
                        slide={slide}
                        onNext={() => goToSlide(1)}
                      />
                    ) : slide.type === 'takeaway' ? (
                      <TakeawaySlideCard
                        slide={slide}
                        accent={post.accent}
                        onOpenFull={() => openReaderDialog(post)}
                      />
                    ) : (
                      <CodeSlideCard
                        slide={slide}
                        accent={post.accent}
                        copyableCode={slide.code ?? post.copyableCode}
                      />
                    )}
                  </div>
                ))}
              </div>

              {activeSlideIndex > 0 && (
                <div className="absolute top-1/2 left-2 z-10 -translate-y-1/2">
                  <CarouselNavButton
                    title="Previous slide"
                    icon={<ChevronLeft size={18} />}
                    onTap={() => goToSlide(activeSlideIndex - 1)}
                  />
                </div>
              )}

              {activeSlideIndex < post.slides.length - 1 && (
                <div className="absolute top-1/2 right-2 z-10 -translate-y-1/2">
                  <CarouselNavButton
                    title="Next slide"
                    icon={<ChevronRight size={18} />}
                    onTap={() => goToSlide(activeSlideIndex + 1)}
                  />
                </div>
              )}
            </div>

            {/* Dot indicators */}
            <div className="mt-[10px] flex items-center justify-center">
              {post.slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goToSlide(i)}
                  aria-label={`Slide ${i + 1}`}
                  className="mx-[3px] h-[6px] cursor-pointer rounded-[10px] transition-all duration-200"
                  style={{
                    width: activeSlideIndex === i ? 20 : 6,
                    backgroundColor:
                      activeSlideIndex === i ? post.accent : '#D4D4DD',
                  }}
                />
              ))}
            </div>

            <div className="my-3 h-px w-full bg-[#F1F1F5]" />

            <PostEngagementBar
              post={post}
              isLiked={isLiked}
              onToggleLike={() => dispatch(toggleLike(post.id))}
              onReadFull={() => openReaderDialog(post)}
            />
          </div>
        </div>
      </CustomContainer>

      {readerPost && (
        <FlutterTipReaderDialog
          post={readerPost}
          onClose={() => setReaderPost(null)}
        />
      )}
    </>
  );
};

const HeaderExpandChip: React.FC<{ onTap: () => void }> = ({ onTap }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      onClick={onTap}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="ml-[6px] flex shrink-0 cursor-pointer items-center gap-[5px] rounded-[20px] px-[10px] py-[4.5px] transition-colors duration-150"
      style={{
        backgroundColor: hovered ? '#14141B' : '#FFFFFF',
        border: `1px solid ${hovered ? '#14141B' : '#E6E6EF'}`,
        color: hovered ? '#FFFFFF' : '#3F3F46',
      }}
    >
      <BookOpen size={12} />
      <span className="text-[11px] font-semibold">Read Post</span>
    </button>
  );
};

const SlideTabsBar: React.FC<{
  slides: FlutterTipSlide[];
  activeIndex: number;
  accent: string;
  onSelectSlide: (index: number) => void;
}> = ({ slides, activeIndex, accent, onSelectSlide }) => {
  const { isMobile } = useViewport();
  const useMultiCol = slides.length > 4 && isMobile;

  return (
    <div className="w-full rounded-[12px] border border-[#ECECF2] bg-[#F5F5F9] p-[3px]">
      <div
        className={
          useMultiCol
            ? 'grid grid-cols-3 gap-1'
            : 'flex items-center'
        }
      >
        {slides.map((s, i) => {
          const isSelected = activeIndex === i;
          return (
            <button
              key={s.tabLabel}
              type="button"
              onClick={() => onSelectSlide(i)}
              className={`cursor-pointer rounded-[9px] px-1 py-[6px] text-center transition-all duration-150 ${
                useMultiCol ? 'w-full' : 'min-w-0 flex-1'
              }`}
              style={{
                backgroundColor: isSelected ? '#FFFFFF' : 'transparent',
                boxShadow: isSelected
                  ? '0 1px 6px rgba(0, 0, 0, 0.05)'
                  : 'none',
              }}
            >
              <span
                className="block truncate text-[11.2px]"
                style={{
                  color: isSelected ? accent : '#71717A',
                  fontWeight: isSelected ? 700 : 500,
                }}
              >
                {s.tabLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const CoverSlideCard: React.FC<{
  slide: FlutterTipSlide;
  onNext: () => void;
}> = ({ slide, onNext }) => {
  const { isMobile } = useViewport();
  const hasCustomGradient = Boolean(slide.coverGradientColors);
  const gradientColors = slide.coverGradientColors ?? [
    '#0A0D1A',
    '#10162E',
    '#090B15',
  ];

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[16px]"
      style={{
        padding: isMobile ? 16 : 20,
        background: `linear-gradient(135deg, ${gradientColors.join(', ')})`,
        border: `1px solid ${
          hasCustomGradient ? 'rgba(255, 255, 255, 0.25)' : '#1E293B'
        }`,
      }}
    >
      <div
        className="pointer-events-none absolute -top-[50px] -right-[40px] h-[190px] w-[190px] rounded-full"
        style={{
          background: `radial-gradient(circle, ${
            hasCustomGradient
              ? 'rgba(255, 255, 255, 0.22)'
              : 'rgba(59, 130, 246, 0.22)'
          } 0%, rgba(0, 0, 0, 0) 70%)`,
        }}
      />

      <div className="no-scrollbar relative z-10 flex h-full flex-col justify-between overflow-x-hidden overflow-y-auto">
        {slide.badgeLabel ? (
          <span
            className="w-fit rounded-[20px] px-[10px] py-1 text-[10.5px] font-semibold"
            style={{
              backgroundColor: hasCustomGradient
                ? 'rgba(255, 255, 255, 0.16)'
                : 'rgba(255, 255, 255, 0.08)',
              border: `1px solid ${
                hasCustomGradient
                  ? 'rgba(255, 255, 255, 0.3)'
                  : 'rgba(255, 255, 255, 0.14)'
              }`,
              color: hasCustomGradient ? '#FFFFFF' : '#93C5FD',
            }}
          >
            {slide.badgeLabel}
          </span>
        ) : (
          <div />
        )}

        <div className="py-3">
          <div
            className="leading-[1.08] font-black tracking-[-0.7px] whitespace-pre-line"
            style={{
              fontSize: isMobile ? 23 : 27,
              color:
                slide.accentBarColors || hasCustomGradient
                  ? '#FFFFFF'
                  : '#60A5FA',
            }}
          >
            {slide.heading}
          </div>

          {slide.accentBarColors && (
            <div
              className="mt-[9px] h-[3.5px] w-[170px] rounded-[10px]"
              style={{
                background: `linear-gradient(90deg, ${slide.accentBarColors.join(
                  ', '
                )})`,
              }}
            />
          )}

          {slide.subheading && (
            <div
              className="mt-[10px] leading-[1.25] font-bold tracking-[-0.2px] whitespace-pre-line"
              style={{
                fontSize: isMobile ? 15 : 16.5,
                color: hasCustomGradient
                  ? 'rgba(255, 255, 255, 0.94)'
                  : slide.accentBarColors
                    ? '#E2E8F0'
                    : '#FFFFFF',
              }}
            >
              {slide.subheading}
            </div>
          )}
        </div>

        <div className="flex items-center">
          <img
            src="/assets/images/fazil.jpg"
            alt="Fazil KP"
            className="h-[30px] w-[30px] shrink-0 rounded-full object-cover"
          />
          <div className="ml-2 min-w-0 flex-1">
            <div
              className="text-[10px]"
              style={{
                color: hasCustomGradient
                  ? 'rgba(255, 255, 255, 0.8)'
                  : '#94A3B8',
              }}
            >
              Written by
            </div>
            <div className="truncate text-[12px] font-bold text-white">
              Fazil KP
            </div>
          </div>
          <button
            type="button"
            onClick={onNext}
            className="flex shrink-0 cursor-pointer items-center gap-1 rounded-[20px] bg-white px-3 py-[7px] text-[#0F172A] transition-transform active:scale-95"
          >
            <span className="text-[11.2px] font-bold">See Code</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
};

const CodeSlideCard: React.FC<{
  slide: FlutterTipSlide;
  accent: string;
  copyableCode: string;
}> = ({ slide, accent, copyableCode }) => {
  const { isMobile } = useViewport();

  return (
    <div
      className="flex h-full w-full flex-col rounded-[16px] border border-[#E0E4F6]"
      style={{
        padding: isMobile ? '14px 14px 12px' : '14px 16px 12px',
        background: 'linear-gradient(135deg, #F6F7FE, #EDF0FC)',
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className="min-w-0 flex-1 truncate font-extrabold tracking-[-0.2px] text-[#242964]"
          style={{ fontSize: isMobile ? 13.5 : 14.5 }}
        >
          {slide.heading.replace(/\n/g, ' · ')}
        </span>
        {slide.badgeLabel && (
          <span
            className="shrink-0 rounded-[20px] bg-white px-2 py-[3px] text-[10px] font-bold"
            style={{
              border: `1px solid ${hexWithAlpha(accent, 0.25)}`,
              color: accent,
            }}
          >
            {slide.badgeLabel}
          </span>
        )}
      </div>

      {slide.description && (
        <p className="mt-1 line-clamp-2 text-[11.4px] leading-[1.35] text-[#374151]">
          {slide.description}
        </p>
      )}

      <div className="mt-[10px] min-h-0 flex-1">
        <MacCodeWindow
          title={slide.codeTitle ?? 'snippet.dart'}
          code={copyableCode}
          showCopy={Boolean(slide.allowCopy)}
        />
      </div>
    </div>
  );
};

const TakeawaySlideCard: React.FC<{
  slide: FlutterTipSlide;
  accent: string;
  onOpenFull: () => void;
}> = ({ slide, accent, onOpenFull }) => {
  const { isMobile } = useViewport();

  return (
    <div
      className="no-scrollbar flex h-full w-full flex-col justify-between overflow-x-hidden overflow-y-auto rounded-[16px] border border-[#262D52]"
      style={{
        padding: isMobile ? 16 : 20,
        background: 'linear-gradient(135deg, #14182F, #1A1F3D, #0F1326)',
      }}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <h4
            className="font-extrabold tracking-[-0.3px] text-white"
            style={{ fontSize: isMobile ? 19 : 21 }}
          >
            {slide.heading}
          </h4>
          {slide.badgeLabel && (
            <span
              className="shrink-0 rounded-[20px] px-[9px] py-1 text-[10.5px] font-semibold text-[#6EE7B7]"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.09)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
              }}
            >
              {slide.badgeLabel}
            </span>
          )}
        </div>

        {slide.subheading && (
          <p className="mt-1 line-clamp-2 text-[12.2px] leading-[1.4] text-[#CBD5E1]">
            {slide.subheading}
          </p>
        )}
      </div>

      {slide.points && (
        <div className="flex flex-col gap-2 py-[10px]">
          {slide.points.map((point, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <CheckCircle2
                size={15}
                className="mt-[2px] shrink-0"
                style={{ color: mixWithWhite(accent, 0.75) }}
              />
              <span className="line-clamp-2 text-[12.2px] leading-[1.35] text-white/90">
                {point}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center">
        <img
          src="/assets/images/fazil.jpg"
          alt="Fazil KP"
          className="h-[30px] w-[30px] shrink-0 rounded-full object-cover"
        />
        <div className="ml-2 min-w-0 flex-1">
          <div className="text-[12px] font-bold text-white">Fazil KP</div>
          <div className="text-[10.5px] text-[#94A3B8]">fazilkp.in</div>
        </div>
        <button
          type="button"
          onClick={onOpenFull}
          className="shrink-0 cursor-pointer rounded-[20px] bg-white px-3 py-[7px] text-[11.2px] font-bold text-[#0F172A] transition-transform active:scale-95"
        >
          Read Full Post
        </button>
      </div>
    </div>
  );
};

const CarouselNavButton: React.FC<{
  icon: React.ReactNode;
  title: string;
  onTap: () => void;
}> = ({ icon, title, onTap }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      title={title}
      onClick={onTap}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-full border border-[#E4E4EC] text-[#18181B] transition-colors"
      style={{
        backgroundColor: hovered ? '#FFFFFF' : 'rgba(255, 255, 255, 0.9)',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12)',
      }}
    >
      {icon}
    </button>
  );
};

const PostEngagementBar: React.FC<{
  post: FlutterTipPost;
  isLiked: boolean;
  onToggleLike: () => void;
  onReadFull: () => void;
}> = ({ post, isLiked, onToggleLike, onReadFull }) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const likeCount = post.initialLikes + (isLiked ? 1 : 0);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const copyExtension = async () => {
    try {
      await navigator.clipboard.writeText(post.copyableCode);
    } catch {
      // ignore clipboard errors
    }
    SoundHelper.play('sounds/tap2.mp3');
    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-[10px]">
      <div className="flex flex-wrap items-center gap-[6px]">
        <PostLikeButton
          isLiked={isLiked}
          count={likeCount}
          onTap={onToggleLike}
        />
        <PostStatPill
          icon={<MessageCircle size={12.5} />}
          label={`${post.commentsCount}`}
        />
        <PostStatPill
          icon={<Repeat2 size={12.5} />}
          label={`${post.repostsCount}`}
        />
        <PostStatPill
          icon={<BarChart2 size={12.5} />}
          label={post.viewsLabel}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11.2px] font-medium text-[#71717A]">
          {post.category} · {post.readTime}
        </span>

        <div className="flex flex-wrap items-center gap-[6px]">
          <PostActionPillButton
            icon={copied ? <Check size={13} /> : <Code2 size={13} />}
            label={copied ? 'Copied!' : 'Copy Code'}
            accent={copied ? '#059669' : post.accent}
            filled={false}
            onTap={copyExtension}
          />
          <PostActionPillButton
            icon={<ArrowUpRight size={13} />}
            label="Full Post"
            accent={post.accent}
            filled={true}
            onTap={onReadFull}
          />
        </div>
      </div>
    </div>
  );
};

const FlutterTipReaderDialog: React.FC<{
  post: FlutterTipPost;
  onClose: () => void;
}> = ({ post, onClose }) => {
  const dispatch = useAppDispatch();
  const likedPostIds = useAppSelector((s) => s.portfolio.likedPostIds);
  const { isMobile } = useViewport();
  const isLiked = likedPostIds.includes(post.id);
  const likeCount = post.initialLikes + (isLiked ? 1 : 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-3 backdrop-blur-[2px] sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-fade-in-up flex max-h-[88vh] w-full max-w-[660px] flex-col overflow-hidden rounded-[24px] border border-[#E6E6EF] bg-white"
        style={{ boxShadow: '0 14px 30px rgba(0, 0, 0, 0.16)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-5 pt-4 pr-[14px] pb-[14px]">
          <img
            src="/assets/images/fazil.jpg"
            alt="Fazil KP"
            className="h-10 w-10 shrink-0 rounded-full object-cover"
          />
          <div className="ml-[10px] min-w-0 flex-1">
            <div className="truncate text-[14px] font-bold text-[#1e1e1e]">
              Fazil KP
            </div>
            <div className="truncate text-[11.5px] font-medium text-[#71717A]">
              {post.category} · {post.readTime}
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
            {post.title}
          </h3>
          <p
            className="mt-[6px] text-[13px] font-semibold"
            style={{ color: post.accent }}
          >
            {post.subtitle}
          </p>
          <p className="mt-[10px] text-[13px] leading-[1.55] text-[#3F3F46]">
            {post.summary}
          </p>

          <div className="mt-4 h-[215px]">
            <MacCodeWindow
              title={post.copyableCodeTitle}
              code={post.copyableCode}
              showCopy={true}
            />
          </div>

          <div className="mt-[18px]">
            <PostBulletSectionCard
              title="Why This Matters"
              icon={<Brain size={14} />}
              accent={post.accent}
              items={post.whyItMatters}
            />
          </div>

          <div className="mt-[14px]">
            <PostBulletSectionCard
              title={post.bonusSectionTitle}
              icon={<Lightbulb size={14} />}
              accent="#059669"
              items={post.bonusIdeas}
            />
          </div>
        </div>

        <div className="h-px w-full bg-[#F1F1F5]" />

        <div className="flex flex-wrap items-center justify-between gap-2 px-[18px] pt-3 pb-[14px]">
          <div className="flex items-center gap-2">
            <PostLikeButton
              isLiked={isLiked}
              count={likeCount}
              onTap={() => dispatch(toggleLike(post.id))}
            />
            <PostStatPill
              icon={<MessageCircle size={12.5} />}
              label={`${post.commentsCount} comments`}
            />
          </div>
          {post.postUrl && (
            <PostActionPillButton
              icon={<ExternalLink size={13} />}
              label="LinkedIn Profile"
              accent="#0A66C2"
              filled={true}
              onTap={() => openExternalUrl(post.postUrl!)}
            />
          )}
        </div>
      </div>
    </div>
  );
};
