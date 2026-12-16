import React, { useEffect, useRef, useState } from 'react';
import { LottieLight, type LottieHandle } from 'lottie-react';
import { PortfolioConst, openExternalUrl } from '../../../core/constants/constants';
import { SoundHelper } from '../../../core/helpers/soundHelper';
import { WhatsAppLauncher } from '../../../core/helpers/whatsappHelper';
import { useViewport } from '../../../core/hooks/useViewport';
import { CustomContainer } from '../../../core/widgets/CustomContainer';

interface FooterIconItem {
  image: string;
  label: string;
  jumpX: number;
  jumpY: number;
  rotationDeg: number;
  onTap: () => void;
}

const footerIcons: FooterIconItem[] = [
  {
    image: '/assets/icons/gitHub.png',
    label: 'GitHub',
    jumpX: 10,
    jumpY: -10,
    rotationDeg: 8.6,
    onTap: () => openExternalUrl(PortfolioConst.gitHubUrl),
  },
  {
    image: '/assets/icons/linkedIn.png',
    label: 'LinkedIn',
    jumpX: -10,
    jumpY: -10,
    rotationDeg: -8.6,
    onTap: () => openExternalUrl(PortfolioConst.linkedInUrl),
  },
  {
    image: '/assets/icons/dart.png',
    label: 'pub.dev',
    jumpX: -10,
    jumpY: -10,
    rotationDeg: 8.6,
    onTap: () => openExternalUrl(PortfolioConst.pubUrl),
  },
  {
    image: '/assets/icons/instagram.png',
    label: 'Instagram',
    jumpX: 10,
    jumpY: -10,
    rotationDeg: 8.6,
    onTap: () => openExternalUrl(PortfolioConst.instagramUrl),
  },
  {
    image: '/assets/icons/whatsApp.png',
    label: 'WhatsApp',
    jumpX: -10,
    jumpY: -10,
    rotationDeg: -8.6,
    onTap: () => WhatsAppLauncher.launch(),
  },
];

export const Footer: React.FC = () => {
  const { isDesktop } = useViewport();
  const [isEmailHovered, setIsEmailHovered] = useState(false);
  const [hoveredIcon, setHoveredIcon] = useState<number | null>(null);
  const [emailAnimData, setEmailAnimData] = useState<object | null>(null);
  const lottieRef = useRef<LottieHandle | null>(null);
  const soundTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/assets/lottie/email.json')
      .then((res) => res.json())
      .then((data) => {
        if (active) setEmailAnimData(data);
      })
      .catch(() => {
        // ignore if lottie json fails
      });
    return () => {
      active = false;
      if (soundTimerRef.current) window.clearTimeout(soundTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!lottieRef.current) return;
    if (isEmailHovered) {
      lottieRef.current.play();
    } else {
      lottieRef.current.stop();
    }
  }, [isEmailHovered]);

  const openGmail = () => {
    const email = PortfolioConst.emailAddress;
    const subject = encodeURIComponent(
      "Your Portfolio Caught My Eye – Let's Talk!"
    );
    const body = encodeURIComponent(
      'Hi Fazil,\n\n' +
        'I came across your portfolio and was really impressed by your work. ' +
        'I’d love to discuss a potential opportunity to collaborate or connect further.\n\n' +
        'Looking forward to hearing from you!\n\n' +
        'Best regards,\n' +
        '[Your Name]'
    );
    openExternalUrl(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`
    );
  };

  return (
    <CustomContainer
      enableIcon={false}
      className="px-4 py-5"
    >
      <div
        className={`flex items-center ${
          isDesktop ? 'flex-row justify-between' : 'flex-col gap-[10px]'
        }`}
      >
        {/* Email with Lottie + animated underline */}
        <div className="flex items-center justify-center">
          <div className="mb-[5px] h-10 w-10 shrink-0">
            {emailAnimData && (
              <LottieLight
                lottieRef={lottieRef}
                src={emailAnimData}
                autoplay={false}
                loop={true}
                style={{ width: 40, height: 40 }}
              />
            )}
          </div>

          <button
            type="button"
            onClick={openGmail}
            onMouseEnter={() => setIsEmailHovered(true)}
            onMouseLeave={() => setIsEmailHovered(false)}
            className="relative ml-2 cursor-pointer pb-[2px] text-[18px] font-medium text-[#1e1e1e]"
          >
            <span>{PortfolioConst.emailAddress}</span>
            <span
              className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#1e1e1e] transition-transform duration-300 ease-in-out"
              style={{
                transform: `scaleX(${isEmailHovered ? 1 : 0})`,
                transformOrigin: 'right center',
              }}
            />
          </button>
        </div>

        {/* Social Icons */}
        <div className="flex flex-wrap items-center justify-center">
          {footerIcons.map((item, idx) => {
            const isHovered = hoveredIcon === idx;
            return (
              <button
                key={item.label}
                type="button"
                title={item.label}
                onClick={item.onTap}
                onMouseEnter={() => {
                  setHoveredIcon(idx);
                  if (soundTimerRef.current)
                    window.clearTimeout(soundTimerRef.current);
                  soundTimerRef.current = window.setTimeout(() => {
                    SoundHelper.play('sounds/tap2.mp3');
                  }, 100);
                }}
                onMouseLeave={() => {
                  setHoveredIcon(null);
                  if (soundTimerRef.current)
                    window.clearTimeout(soundTimerRef.current);
                }}
                className="cursor-pointer px-[10px] py-2 transition-transform duration-300 ease-in-out"
                style={{
                  transform: isHovered
                    ? `translate(${item.jumpX}px, ${item.jumpY}px) rotate(${item.rotationDeg}deg)`
                    : 'translate(0px, 0px) rotate(0deg)',
                }}
              >
                <img
                  src={item.image}
                  alt={item.label}
                  className="h-[50px] w-[50px] rounded-[12px] object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>
    </CustomContainer>
  );
};
