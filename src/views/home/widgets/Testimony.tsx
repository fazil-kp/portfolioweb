import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { type TestimonyItem, testimonies } from '../../../core/helpers/testimonyHelper';
import { CustomContainer } from '../../../core/widgets/CustomContainer';

const MAX_CARD_WIDTH = 350;
const CARD_SPACING = 15;
const AUTO_SCROLL_SPEED = 52; // px per second

export const Testimony: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(1000);
  const [expandedCount, setExpandedCount] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartX = useRef(0);
  const dragStartScrollLeft = useRef(0);
  const resumeTimerRef = useRef<number | null>(null);
  const animCancelRef = useRef<number | null>(null);

  const hasMultiple = testimonies.length > 1;
  const isCompact = containerWidth < 500;
  const cardWidth =
    containerWidth < MAX_CARD_WIDTH
      ? Math.max(240, containerWidth)
      : MAX_CARD_WIDTH;
  const itemExtent = cardWidth + CARD_SPACING;

  // Triple the list for seamless infinite scrolling in both directions
  const repeatedItems = hasMultiple
    ? [...testimonies, ...testimonies, ...testimonies]
    : testimonies;
  const cycleExtent = testimonies.length * itemExtent;

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) setContainerWidth(entry.contentRect.width);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Initialize scroll offset to middle cycle
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !hasMultiple) return;
    if (el.scrollLeft < 10) {
      el.scrollLeft = cycleExtent;
    }
  }, [cycleExtent, hasMultiple]);

  const recenterIfNeeded = useCallback(() => {
    const el = scrollRef.current;
    if (!el || !hasMultiple || cycleExtent <= 0) return;
    if (el.scrollLeft < cycleExtent * 0.4) {
      el.scrollLeft += cycleExtent;
    } else if (el.scrollLeft > cycleExtent * 1.6) {
      el.scrollLeft -= cycleExtent;
    }
  }, [cycleExtent, hasMultiple]);

  const pauseAutoScrollTemporarily = useCallback((delayMs = 1200) => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    isPausedRef.current = true;
    resumeTimerRef.current = window.setTimeout(() => {
      isPausedRef.current = false;
    }, delayMs);
  }, []);

  // Continuous RAF auto-scroll ticker
  useEffect(() => {
    if (!hasMultiple) return;
    let rafId = 0;
    let lastTime: number | null = null;

    const tick = (now: number) => {
      const el = scrollRef.current;
      if (
        el &&
        !isPausedRef.current &&
        !isDraggingRef.current &&
        expandedCount === 0
      ) {
        if (lastTime !== null) {
          const dt = Math.min((now - lastTime) / 1000, 0.05);
          el.scrollLeft += dt * AUTO_SCROLL_SPEED;
          recenterIfNeeded();
        }
        lastTime = now;
      } else {
        lastTime = null;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, [expandedCount, hasMultiple, recenterIfNeeded]);

  const scrollByCards = (delta: number) => {
    const el = scrollRef.current;
    if (!el || !hasMultiple) return;
    pauseAutoScrollTemporarily(1500);
    if (animCancelRef.current) window.cancelAnimationFrame(animCancelRef.current);

    const start = el.scrollLeft;
    const currentIndex =
      delta > 0
        ? Math.floor(start / itemExtent + 0.05)
        : Math.ceil(start / itemExtent - 0.05);
    const target = (currentIndex + delta) * itemExtent;
    const duration = 500;
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.scrollLeft = start + (target - start) * eased;
      if (t < 1) {
        animCancelRef.current = window.requestAnimationFrame(step);
      } else {
        recenterIfNeeded();
      }
    };
    animCancelRef.current = window.requestAnimationFrame(step);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    if ((e.target as HTMLElement).closest('button')) return;
    const el = scrollRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartX.current = e.clientX;
    dragStartScrollLeft.current = el.scrollLeft;
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft = dragStartScrollLeft.current - (e.clientX - dragStartX.current);
    recenterIfNeeded();
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    recenterIfNeeded();
    pauseAutoScrollTemporarily();
  };

  const handleExpansionChanged = useCallback((expanded: boolean) => {
    setExpandedCount((c) => Math.max(0, c + (expanded ? 1 : -1)));
  }, []);

  if (testimonies.length === 0) return null;

  return (
    <div
      className="relative h-[300px] w-full"
      style={{ boxShadow: '0 0 30px 15px rgba(255, 255, 255, 0.8)' }}
    >
      <div
        ref={scrollRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onScroll={() => {
          if (!isDraggingRef.current && isPausedRef.current) recenterIfNeeded();
        }}
        className="no-scrollbar flex h-full w-full overflow-x-auto py-[5px] select-none"
        style={{
          cursor: hasMultiple ? (isDragging ? 'grabbing' : 'grab') : 'default',
          touchAction: 'pan-y',
        }}
      >
        {repeatedItems.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="h-full shrink-0"
            style={{ width: cardWidth, marginRight: CARD_SPACING }}
          >
            <TestimonyCard
              model={item}
              footerTrailingInset={hasMultiple && isCompact ? 76 : 0}
              onExpansionChanged={handleExpansionChanged}
            />
          </div>
        ))}
      </div>

      {hasMultiple && !isCompact && (
        <>
          <div
            className="pointer-events-none absolute top-0 bottom-0 left-0 w-7"
            style={{
              background: 'linear-gradient(90deg, #FFFFFF, rgba(255,255,255,0))',
            }}
          />
          <div
            className="pointer-events-none absolute top-0 right-0 bottom-0 w-7"
            style={{
              background: 'linear-gradient(270deg, #FFFFFF, rgba(255,255,255,0))',
            }}
          />
          <div className="absolute top-1/2 left-2 z-10 -translate-y-1/2">
            <TestimonyNavButton
              title="Previous testimonial"
              icon={<ChevronLeft size={20} />}
              onTap={() => scrollByCards(-1)}
            />
          </div>
          <div className="absolute top-1/2 right-2 z-10 -translate-y-1/2">
            <TestimonyNavButton
              title="Next testimonial"
              icon={<ChevronRight size={20} />}
              onTap={() => scrollByCards(1)}
            />
          </div>
        </>
      )}

      {hasMultiple && isCompact && (
        <div className="absolute right-[14px] bottom-[27px] z-10 flex items-center gap-2">
          <TestimonyNavButton
            title="Previous testimonial"
            size={30}
            icon={<ChevronLeft size={17} />}
            onTap={() => scrollByCards(-1)}
          />
          <TestimonyNavButton
            title="Next testimonial"
            size={30}
            icon={<ChevronRight size={17} />}
            onTap={() => scrollByCards(1)}
          />
        </div>
      )}
    </div>
  );
};

const TestimonyNavButton: React.FC<{
  icon: React.ReactNode;
  title: string;
  onTap: () => void;
  size?: number;
}> = ({ icon, title, onTap, size = 34 }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      title={title}
      onClick={onTap}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex cursor-pointer items-center justify-center rounded-full border border-[#E4E4EC] text-[#18181B] transition-all duration-150"
      style={{
        height: size,
        width: size,
        backgroundColor: hovered ? '#FFFFFF' : 'rgba(255, 255, 255, 0.92)',
        boxShadow: hovered
          ? '0 2px 8px rgba(0, 0, 0, 0.16)'
          : '0 2px 8px rgba(0, 0, 0, 0.1)',
      }}
    >
      {icon}
    </button>
  );
};

const TestimonyCard: React.FC<{
  model: TestimonyItem;
  footerTrailingInset: number;
  onExpansionChanged: (expanded: boolean) => void;
}> = ({ model, footerTrailingInset, onExpansionChanged }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    return () => {
      if (isExpanded) onExpansionChanged(false);
    };
  }, [isExpanded, onExpansionChanged]);

  const toggle = () => {
    const next = !isExpanded;
    setIsExpanded(next);
    onExpansionChanged(next);
  };

  return (
    <CustomContainer
      enableIcon={false}
      className="flex h-full flex-col justify-between p-[18px]"
    >
      {!isExpanded ? (
        <div
          role="button"
          tabIndex={0}
          onClick={toggle}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') toggle();
          }}
          className="cursor-pointer"
        >
          <p className="line-clamp-6 text-justify text-[13px] leading-[2.2] text-[#1e1e1e]">
            {model.title}
          </p>
          <span className="text-[13px] font-medium text-[#1e1e1e]">
            ... View more
          </span>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={toggle}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') toggle();
          }}
          className="h-[210px] cursor-pointer overflow-y-auto pr-1 pb-1"
        >
          <p className="text-justify text-[13px] leading-[2.2] text-[#1e1e1e]">
            {model.title}{' '}
            <span className="font-medium text-[#1e1e1e]">... View less</span>
          </p>
        </div>
      )}

      <div
        className="flex items-center"
        style={{ paddingRight: footerTrailingInset }}
      >
        <img
          src={model.image}
          alt={model.name}
          draggable={false}
          className="mr-[10px] h-10 w-10 shrink-0 rounded-[20px] object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13px] font-semibold text-[#1e1e1e]">
            {model.name}
          </div>
          <div className="truncate text-[13px] text-[#4B5563]">
            {model.companyName}
          </div>
        </div>
      </div>
    </CustomContainer>
  );
};
