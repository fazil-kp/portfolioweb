import React from 'react';
import { Copyright } from 'lucide-react';

export const CopyRights: React.FC = () => {
  return (
    <div className="flex items-center justify-center text-center text-[12px] text-[#4B5563]">
      <Copyright size={12} className="mr-1 inline-block text-[#4B5563]" />
      <span>2026 Fazil KP</span>
    </div>
  );
};
