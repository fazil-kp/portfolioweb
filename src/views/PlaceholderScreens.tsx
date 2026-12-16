import React from 'react';
import { useViewport } from '../core/hooks/useViewport';
import { CustomContainer } from '../core/widgets/CustomContainer';

const ComingSoonScreen: React.FC<{ title: string }> = ({ title }) => {
  const { isDesktop, desktopHorizontalPadding } = useViewport();

  return (
    <div
      className="w-full"
      style={{
        paddingLeft: isDesktop ? desktopHorizontalPadding : 15,
        paddingRight: isDesktop ? desktopHorizontalPadding : 15,
      }}
    >
      <CustomContainer enableIcon={false} className="flex h-[600px] items-center justify-center">
        <p className="text-[16px] leading-[1.4] font-normal text-[#6B7280]">
          {title} Coming Soon....
        </p>
      </CustomContainer>
    </div>
  );
};

export const AboutScreen: React.FC = () => (
  <ComingSoonScreen title="About Screen" />
);

export const WorkScreen: React.FC = () => (
  <ComingSoonScreen title="Work Screen" />
);

export const ContactScreen: React.FC = () => (
  <ComingSoonScreen title="Contact Screen" />
);
