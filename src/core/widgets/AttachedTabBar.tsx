import React, { useState } from 'react';
import { hexWithAlpha, mixWithWhite } from '../constants/constants';
import { useViewport } from '../hooks/useViewport';

export interface AttachedTabItem {
  label: string;
  accent: string;
}

interface AttachedTabBarProps {
  items: AttachedTabItem[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  compactBreakpoint?: number;
}

export const AttachedTabBar: React.FC<AttachedTabBarProps> = ({
  items,
  selectedIndex,
  onSelect,
  compactBreakpoint = 560,
}) => {
  const { isMobile, width } = useViewport();
  const isCompact = isMobile || width < compactBreakpoint;

  return (
    <div className="flex flex-col">
      <div
        className={isCompact ? 'p-2' : 'px-2 pt-2'}
      >
        {isCompact ? (
          <div className="grid grid-cols-2 gap-1.5">
            {items.map((item, i) => (
              <AttachedHeaderTab
                key={item.label}
                item={item}
                isSelected={selectedIndex === i}
                isCompact={true}
                onTap={() => onSelect(i)}
              />
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-1">
            {items.map((item, i) => (
              <div key={item.label} className="min-w-0 flex-1">
                <AttachedHeaderTab
                  item={item}
                  isSelected={selectedIndex === i}
                  isCompact={false}
                  onTap={() => onSelect(i)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="h-px w-full bg-[#F0F0F5]" />
    </div>
  );
};

interface AttachedHeaderTabProps {
  item: AttachedTabItem;
  isSelected: boolean;
  isCompact: boolean;
  onTap: () => void;
}

const AttachedHeaderTab: React.FC<AttachedHeaderTabProps> = ({
  item,
  isSelected,
  isCompact,
  onTap,
}) => {
  const [hovered, setHovered] = useState(false);

  const bgColor = isSelected
    ? mixWithWhite(item.accent, 0.08)
    : hovered
      ? '#F8F8FB'
      : isCompact
        ? '#FAFAFD'
        : '#FFFFFF';

  const textColor = isSelected
    ? '#141418'
    : hovered
      ? '#27272A'
      : '#6B6B76';

  return (
    <button
      type="button"
      onClick={onTap}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`flex w-full cursor-pointer flex-col items-center transition-colors duration-150 ${
        isCompact ? 'rounded-[10px]' : 'rounded-t-[11px]'
      }`}
      style={{
        backgroundColor: bgColor,
        border: isCompact
          ? `1px solid ${
              isSelected ? hexWithAlpha(item.accent, 0.35) : '#ECECF2'
            }`
          : undefined,
      }}
    >
      <div
        className="flex w-full items-center justify-center whitespace-nowrap"
        style={{
          paddingLeft: isCompact ? 8 : 7,
          paddingRight: isCompact ? 8 : 7,
          paddingTop: isCompact ? 8 : 10.5,
          paddingBottom: isCompact ? 7 : 10.5,
        }}
      >
        <span
          className="truncate"
          style={{
            color: textColor,
            fontSize: isCompact ? '11.6px' : '12.8px',
            fontWeight: isSelected ? 600 : 500,
          }}
        >
          {item.label}
        </span>
      </div>
      <div
        className="h-[2px] rounded-[2px] transition-all duration-150"
        style={{
          width: isSelected ? (isCompact ? 24 : 36) : 0,
          marginBottom: isCompact ? 3 : 0,
          backgroundColor: isSelected ? item.accent : 'transparent',
        }}
      />
    </button>
  );
};
