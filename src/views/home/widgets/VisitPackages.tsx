import React, { useEffect, useRef, useState } from 'react';
import { PortfolioConst, openExternalUrl } from '../../../core/constants/constants';
import { SoundHelper } from '../../../core/helpers/soundHelper';

export const VisitPackages: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [textLight, setTextLight] = useState(false);
  const [circleOrigin, setCircleOrigin] = useState({ x: 260, y: 45 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const iconRef = useRef<HTMLImageElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const soundTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const updateOrigin = () => {
      if (!containerRef.current || !iconRef.current) return;
      const parentRect = containerRef.current.getBoundingClientRect();
      const iconRect = iconRef.current.getBoundingClientRect();
      setCircleOrigin({
        x: iconRect.left - parentRect.left + iconRect.width / 2,
        y: iconRect.top - parentRect.top + iconRect.height / 2,
      });
    };
    updateOrigin();
    window.addEventListener('resize', updateOrigin);
    return () => window.removeEventListener('resize', updateOrigin);
  }, []);

  useEffect(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (isHovered) {
      timerRef.current = window.setTimeout(() => setTextLight(true), 200);
    } else {
      timerRef.current = window.setTimeout(() => setTextLight(false), 300);
    }
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [isHovered]);

  const textColor = textLight ? '#FFFFFF' : '#1e1e1e';

  return (
    <div
      ref={containerRef}
      className="relative flex h-[328px] w-full flex-col overflow-hidden rounded-[22px] bg-[#f7f7f9] p-5"
    >
      {/* Expanding circle from Dart icon origin */}
      <div
        className="pointer-events-none absolute rounded-full bg-[#01579b] transition-transform duration-[800ms] ease-in-out"
        style={{
          width: 1100,
          height: 1100,
          left: circleOrigin.x - 550,
          top: circleOrigin.y - 550,
          transform: isHovered ? 'scale(1)' : 'scale(0)',
          transformOrigin: 'center center',
        }}
      />

      <div className="relative z-10 flex h-full flex-col">
        {/* Top Row */}
        <div className="flex items-center">
          <img
            src="/assets/images/fazil.jpg"
            alt="Fazil KP"
            className="h-10 w-10 shrink-0 rounded-full bg-[#f7f7f9] object-cover"
          />
          <div className="ml-2 min-w-0 flex-1">
            <div
              className="truncate text-[12px] font-bold transition-colors duration-300"
              style={{ color: textColor }}
            >
              Fazil KP
            </div>
            <div
              className="truncate text-[12px] transition-colors duration-300"
              style={{ color: textColor }}
            >
              @fazilkp.in
            </div>
          </div>
          <img
            ref={iconRef}
            src="/assets/icons/dart.png"
            alt="Dart"
            className="ml-2 h-[50px] w-[50px] shrink-0 object-contain"
          />
        </div>

        {/* Body */}
        <div className="no-scrollbar mt-3 flex-1 overflow-y-auto">
          <p
            className="text-[13.5px] leading-[1.45] font-medium transition-colors duration-300"
            style={{ color: textColor }}
          >
            Explore my open-source Flutter packages on{' '}
            <button
              type="button"
              onClick={() => openExternalUrl(PortfolioConst.pubUrl)}
              className="cursor-pointer font-bold underline decoration-[1.5px]"
              style={{ color: textColor, textDecorationColor: textColor }}
            >
              pub.dev
            </button>{' '}
            crafted with a deep focus on performance, design consistency, and developer productivity. Whether you&apos;re building for mobile, web, or desktop, there&apos;s something to elevate your Flutter workflow.
          </p>
        </div>

        {/* CTA */}
        <button
          type="button"
          onClick={() => openExternalUrl(PortfolioConst.pubUrl)}
          onMouseEnter={() => {
            setIsHovered(true);
            if (soundTimerRef.current) window.clearTimeout(soundTimerRef.current);
            soundTimerRef.current = window.setTimeout(() => {
              SoundHelper.play('sounds/tap1.mp3');
            }, 100);
          }}
          onMouseLeave={() => {
            setIsHovered(false);
            if (soundTimerRef.current) window.clearTimeout(soundTimerRef.current);
          }}
          className="mt-[10px] w-full cursor-pointer rounded-[22px] border border-[#e5e5e5] p-2 text-center text-[14px] font-semibold transition-colors duration-300"
          style={{ color: textColor }}
        >
          Get Packages
        </button>
      </div>
    </div>
  );
};
