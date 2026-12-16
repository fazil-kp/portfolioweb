import React from 'react';
import { Copyright } from 'lucide-react';

export const CopyRights: React.FC = () => {
  return (
    <div className="flex items-center justify-center text-center text-[12px] text-[#4B5563]">
      <Copyright size={12} className="mr-1 inline-block text-[#4B5563]" />
      <span>2026 Fazil KP&nbsp;&nbsp;•&nbsp;&nbsp;</span>
      <svg
        width="12"
        height="12"
        viewBox="-11.5 -10.23174 23 20.46348"
        className="mr-1 inline-block text-[#087EA4]"
        aria-label="React"
      >
        <circle cx="0" cy="0" r="2.05" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
      <span>Built with React &amp; Tailwind CSS</span>
    </div>
  );
};
