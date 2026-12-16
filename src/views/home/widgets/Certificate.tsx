import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../core/store/hooks';
import { setCertificatePage } from '../../../core/store/portfolioSlice';
import { CustomContainer } from '../../../core/widgets/CustomContainer';

const certificateImages = [
  '/assets/certificate/maitexa_flutter.jpg',
  '/assets/certificate/flutter.png',
  '/assets/certificate/python.png',
  '/assets/certificate/javascript.jpg',
];

export const Certificate: React.FC = () => {
  const dispatch = useAppDispatch();
  const certificatePage = useAppSelector((s) => s.portfolio.certificatePage);

  useEffect(() => {
    const timer = window.setInterval(() => {
      dispatch(setCertificatePage((certificatePage + 1) % certificateImages.length));
    }, 5000);
    return () => window.clearInterval(timer);
  }, [certificatePage, dispatch]);

  return (
    <CustomContainer
      enableIcon={false}
      className="flex h-[328px] flex-col p-[10px]"
    >
      <div className="relative flex min-h-0 flex-1 items-center overflow-hidden">
        <div
          className="flex h-[255px] w-full transition-transform duration-500 ease-in-out"
          style={{
            transform: `translate3d(-${certificatePage * 100}%, 0, 0)`,
          }}
        >
          {certificateImages.map((src) => (
            <div key={src} className="h-full w-full shrink-0 px-[10px]">
              <img
                src={src}
                alt="Certificate"
                className="h-full w-full rounded-[12px] object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-[10px] mb-[10px] flex items-center justify-center gap-2">
        {certificateImages.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => dispatch(setCertificatePage(idx))}
            aria-label={`Certificate ${idx + 1}`}
            className="h-2 w-2 cursor-pointer rounded-full transition-colors duration-200"
            style={{
              backgroundColor:
                certificatePage === idx ? '#1e1e1e' : 'rgba(156, 163, 175, 0.4)',
            }}
          />
        ))}
      </div>
    </CustomContainer>
  );
};
