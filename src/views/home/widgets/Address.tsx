import React from 'react';
import { CustomContainer } from '../../../core/widgets/CustomContainer';

export const Address: React.FC = () => {
  return (
    <CustomContainer
      enableIcon={false}
      image="/assets/images/address_map.png"
      className="flex h-[202px] flex-col justify-between overflow-hidden"
    >
      <div className="flex flex-col items-start">
        <div className="h-[60px]" />
        <div className="flex w-full justify-center">
          <LocationChip />
        </div>
      </div>

      <div className="p-3">
        <span
          className="inline-block rounded-[6px] bg-[#fbfbfa] px-3 py-[5px] text-[14px] font-semibold text-black/85"
          style={{ boxShadow: '0 1px 4px rgba(0, 0, 0, 0.1)' }}
        >
          Keralam, India
        </span>
      </div>
    </CustomContainer>
  );
};

const LocationChip: React.FC = () => {
  return (
    <div className="relative flex h-[50px] w-[50px] items-center justify-center">
      <div
        className="animate-location-ripple absolute h-[30px] w-[30px] rounded-full"
        style={{ backgroundColor: '#669cff' }}
      />
      <div
        className="relative z-10 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white p-[3px]"
        style={{ boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)' }}
      >
        <div className="h-full w-full rounded-full bg-[#669cff]" />
      </div>
    </div>
  );
};
