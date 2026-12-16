import React from 'react';

interface FlutterLogoProps {
  size?: number;
  className?: string;
}

export const FlutterLogo: React.FC<FlutterLogoProps> = ({ size = 20, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-label="Flutter Logo"
    >
      <path d="M14.314 2L4 12.314l3.182 3.182L20.678 2h-6.364z" fill="#47C5FB" />
      <path d="M14.314 11.495L9.146 16.663l3.182 3.182 8.35-8.35h-6.364z" fill="#47C5FB" />
      <path d="M12.328 19.845l2.37 2.155h6.03l-5.218-5.337-3.182 3.182z" fill="#00569E" />
      <path d="M9.146 16.663l3.182-3.182 3.182 3.182-3.182 3.182-3.182-3.182z" fill="#00B5F8" />
    </svg>
  );
};
