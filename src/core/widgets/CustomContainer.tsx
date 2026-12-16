import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface CustomContainerProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  enableIcon?: boolean;
  icon?: React.ReactNode;
  iconColor?: string;
  onIconTap?: () => void;
  image?: string;
}

export const CustomContainer: React.FC<CustomContainerProps> = ({
  children,
  className = '',
  style,
  enableIcon = false,
  icon,
  iconColor,
  onIconTap,
  image,
}) => {
  const [iconHovered, setIconHovered] = useState(false);

  const bgStyle: React.CSSProperties = {
    backgroundColor: '#f7f7f9',
    borderRadius: '22px',
    ...(image
      ? {
          backgroundImage: `url("${image}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }
      : {}),
    ...style,
  };

  return (
    <div className={`relative w-full ${className}`} style={bgStyle}>
      {children}
      {enableIcon && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onIconTap?.();
          }}
          onMouseEnter={() => setIconHovered(true)}
          onMouseLeave={() => setIconHovered(false)}
          aria-label="Action"
          className="absolute top-[10px] right-[10px] z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-all duration-300"
          style={{
            backgroundColor: iconHovered ? '#ffffff' : 'rgba(255, 255, 255, 0.05)',
            boxShadow: iconHovered ? '0 4px 4px rgba(0, 0, 0, 0.15)' : 'none',
            border: iconHovered
              ? 'none'
              : `2px solid ${iconColor ?? 'rgba(222, 222, 224, 0.7)'}`,
            color: iconHovered ? '#1e1e1e' : iconColor ?? '#9c9ea0',
          }}
        >
          {icon ?? <ArrowUpRight size={iconHovered ? 18 : 16} />}
        </button>
      )}
    </div>
  );
};
