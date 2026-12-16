import React, { useState } from 'react';
import { mixWithWhite } from '../constants/constants';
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
        className="pt-2"
        style={{
          paddingLeft: isMobile ? 6 : 8,
          paddingRight: isMobile ? 6 : 8,
        }}
      >
        {isCompact ? (
          <div className="no-scrollbar flex w-full items-center gap-[3px] overflow-x-auto">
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
    ? mixWithWhite(item.accent, 0.065)
    : hovered
      ? '#F8F8FB'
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
      className={`flex cursor-pointer flex-col items-center rounded-t-[11px] transition-colors duration-150 ${
        isCompact ? 'min-w-max flex-1 shrink-0' : 'w-full'
      }`}
      style={{ backgroundColor: bgColor }}
    >
      <div
        className="flex items-center justify-center whitespace-nowrap"
        style={{
          paddingLeft: isCompact ? 11 : 7,
          paddingRight: isCompact ? 11 : 7,
          paddingTop: isCompact ? 9 : 10.5,
          paddingBottom: isCompact ? 9 : 10.5,
        }}
      >
        <span
          className={isCompact ? '' : 'truncate'}
          style={{
            color: textColor,
            fontSize: isCompact ? '11.8px' : '12.8px',
            fontWeight: isSelected ? 600 : 500,
          }}
        >
          {item.label}
        </span>
      </div>
      <div
        className="h-[2px] rounded-[2px] transition-all duration-150"
        style={{
          width: isSelected ? (isCompact ? 26 : 36) : 0,
          backgroundColor: isSelected ? item.accent : 'transparent',
        }}
      />
    </button>
  );
};
