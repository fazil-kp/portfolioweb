import React from 'react';

interface CustomStatusCardProps {
  logoPath: string;
  text: string;
  backgroundColor?: string;
  textColor?: string;
  onTap?: () => void;
}

export const CustomStatusCard: React.FC<CustomStatusCardProps> = ({
  logoPath,
  text,
  backgroundColor = '#E8F5E8',
  textColor = '#000000',
  onTap,
}) => {
  return (
    <button
      type="button"
      onClick={onTap}
      className="group flex h-[70px] w-full cursor-pointer items-center rounded-[22px] px-[14px] py-2 text-left transition-transform duration-150 active:scale-[0.99] xl:px-5"
      style={{ backgroundColor, color: textColor }}
    >
      <img
        src={logoPath}
        alt=""
        className="h-[35px] w-[35px] shrink-0 rounded-[10px] object-contain"
        loading="eager"
      />
      <span className="ml-3 truncate text-[14.5px] leading-[1.2] font-medium xl:ml-4 xl:text-[16px] 2xl:text-[18px]">
        {text}
      </span>
    </button>
  );
};
