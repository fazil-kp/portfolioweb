import React from 'react';
import { AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const NoRouteScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div
      className="flex min-h-screen w-full items-center justify-center p-4"
      style={{
        background: 'linear-gradient(135deg, #EF4444, #FFFFFF)',
      }}
    >
      <div
        className="flex flex-col items-center rounded-[16px] bg-white p-8 text-center"
        style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
      >
        <AlertCircle size={100} className="text-[#EF4444]" />
        <h1 className="mt-5 text-[22px] font-bold text-[#1e1e1e]">
          Oops! Something went wrong.
        </h1>
        <p className="mt-[10px] text-[16px] text-[#6B7280]">
          This page does not exist.
        </p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-[30px] cursor-pointer rounded-[6px] bg-[#1e1e1e] px-6 py-4 text-[16px] font-medium text-white transition-opacity hover:opacity-90"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};
