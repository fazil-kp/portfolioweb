import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../core/store/hooks';
import {
  selectPhotoCategory,
  setPhotoHovering,
  setPhotoIndex,
} from '../../../core/store/portfolioSlice';
import { useViewport } from '../../../core/hooks/useViewport';
import { allPhotosModel } from '../../../models/allPhotosData';

export const AllPhotos: React.FC = () => {
  const dispatch = useAppDispatch();
  const selectedPhotoIcon = useAppSelector((s) => s.portfolio.selectedPhotoIcon);
  const photoIndex = useAppSelector((s) => s.portfolio.photoIndex);
  const isPhotoHovering = useAppSelector((s) => s.portfolio.isPhotoHovering);
  const { isDesktop } = useViewport();

  const images =
    allPhotosModel.carouselImages[selectedPhotoIcon] ?? ['/assets/images/fazilmain.jpeg'];
  const hasMultiple = images.length > 1;
  const activeIndex = Math.min(Math.max(photoIndex, 0), images.length - 1);

  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStartX = useRef<number | null>(null);
  const lastWheelAt = useRef(0);
  const timerRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const goToIndex = useCallback(
    (nextIdx: number) => {
      if (!hasMultiple) return;
      const wrapped = ((nextIdx % images.length) + images.length) % images.length;
      dispatch(setPhotoIndex(wrapped));
    },
    [dispatch, hasMultiple, images.length]
  );

  const restartTimer = useCallback(() => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    if (!hasMultiple) return;
    timerRef.current = window.setInterval(() => {
      if (!isDragging) {
        dispatch(setPhotoIndex((activeIndex + 1) % images.length));
      }
    }, 5000);
  }, [activeIndex, dispatch, hasMultiple, images.length, isDragging]);

  useEffect(() => {
    restartTimer();
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [restartTimer]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    const dx = e.deltaX;
    const dy = e.deltaY;
    if (Math.abs(dx) <= Math.abs(dy) || Math.abs(dx) < 12) return;

    const now = Date.now();
    if (now - lastWheelAt.current < 320) return;
    lastWheelAt.current = now;

    restartTimer();
    goToIndex(dx > 0 ? activeIndex + 1 : activeIndex - 1);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    // Ignore drags starting on interactive buttons
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartX.current = e.clientX;
    setIsDragging(true);
    setDragOffset(0);
    if (timerRef.current) window.clearInterval(timerRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartX.current === null) return;
    setDragOffset(e.clientX - dragStartX.current);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    const width = containerRef.current?.clientWidth || 300;
    const threshold = Math.min(50, width * 0.18);
    if (dragOffset < -threshold) {
      goToIndex(activeIndex + 1);
    } else if (dragOffset > threshold) {
      goToIndex(activeIndex - 1);
    }
    dragStartX.current = null;
    setIsDragging(false);
    setDragOffset(0);
    restartTimer();
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => dispatch(setPhotoHovering(true))}
      onMouseLeave={() => {
        dispatch(setPhotoHovering(false));
        if (isDragging) handlePointerUp();
      }}
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative h-[410px] w-full overflow-hidden rounded-[22px] bg-[#f7f7f9] select-none"
      style={{
        cursor: hasMultiple ? (isDragging ? 'grabbing' : 'grab') : 'default',
        touchAction: 'pan-y',
      }}
    >
      {/* Carousel Track */}
      <div
        className="flex h-full w-full"
        style={{
          transform: `translate3d(calc(-${activeIndex * 100}% + ${dragOffset}px), 0, 0)`,
          transition: isDragging ? 'none' : 'transform 450ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {images.map((src) => (
          <img
            key={src}
            src={src}
            alt="Fazil KP"
            draggable={false}
            className="h-full w-full shrink-0 object-cover object-center"
          />
        ))}
      </div>

      {/* Top-Left Dots Indicator */}
      {hasMultiple && (
        <div
          className="absolute top-[22px] left-5 z-10 flex items-center gap-[5px] rounded-[20px] px-[10px] py-[6px]"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.28)',
            border: '1px solid rgba(255, 255, 255, 0.18)',
          }}
        >
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                restartTimer();
                goToIndex(i);
              }}
              aria-label={`Slide ${i + 1}`}
              className="h-[6px] cursor-pointer rounded-[4px] transition-all duration-200"
              style={{
                width: activeIndex === i ? 16 : 6,
                backgroundColor:
                  activeIndex === i ? '#FFFFFF' : 'rgba(255, 255, 255, 0.5)',
              }}
            />
          ))}
        </div>
      )}

      {/* Top-Right Selected Category Badge */}
      <img
        src={selectedPhotoIcon}
        alt=""
        draggable={false}
        className="pointer-events-none absolute top-5 right-5 z-10 h-10 w-10 rounded-[12px] object-contain"
      />

      {/* Bottom Category Dock */}
      <div
        className="absolute right-0 bottom-0 left-0 z-10 px-5 transition-transform duration-500 ease-in-out"
        style={{
          transform: isDesktop
            ? isPhotoHovering
              ? 'translateY(0)'
              : 'translateY(100%)'
            : 'translateY(0)',
        }}
      >
        <div
          className="mb-5 flex items-center justify-around rounded-[40px] py-[5px] backdrop-blur-sm"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,255,255,0.5), rgba(255,255,255,0.5))',
            border: '1px solid rgba(255, 255, 255, 0.3)',
          }}
        >
          {allPhotosModel.iconAssets.map((asset) => {
            const isSelected = selectedPhotoIcon === asset;
            return (
              <button
                key={asset}
                type="button"
                onClick={() => {
                  if (!isSelected) {
                    const categoryImages =
                      allPhotosModel.carouselImages[asset] ?? [];
                    dispatch(
                      selectPhotoCategory({
                        iconAsset: asset,
                        categoryImages,
                      })
                    );
                  }
                }}
                aria-label="Switch gallery album"
                className="cursor-pointer rounded-[30px] p-2 transition-transform duration-200"
                style={{
                  opacity: isSelected ? 1 : 0.8,
                  transform: `scale(${isSelected ? 1.4 : 1.2})`,
                }}
              >
                <img
                  src={asset}
                  alt=""
                  draggable={false}
                  className="h-[25px] w-[25px] rounded-[4px] object-contain"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
