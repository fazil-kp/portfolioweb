import React from 'react';
import { useViewport } from '../hooks/useViewport';

export const DesktopSiteViewport: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isVirtualDesktop, virtualScale } = useViewport();

  if (!isVirtualDesktop) {
    return <>{children}</>;
  }

  return (
    <div
      className="w-full overflow-x-hidden"
      style={{
        width: 1080,
        transform: `scale(${virtualScale})`,
        transformOrigin: 'top left',
      }}
    >
      {children}
    </div>
  );
};
