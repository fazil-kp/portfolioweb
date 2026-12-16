import React, { useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, Copy, Heart } from 'lucide-react';
import { SoundHelper } from '../helpers/soundHelper';
import { hexWithAlpha, mixWithWhite } from '../constants/constants';

const DART_TOKEN_REGEX =
  /("[^"]*")|('[^']*')|(\/\/.*$)|(\b(?:extension|on|get|return|void|final|const|class|extends|double|bool|int|super|this|null|required|true|false)\b)|(\b(?:Widget|SizedBox|Column|Row|FirstColumnWidget|SecondColumnWidget|FirstRowWidget|SecondRowWidget|SpacingExtension|ContextExtensions|Responsive|ResponsiveExample|CounterPage|_CounterPageState|SmartExpand|Expanded|SingleChildScrollView|MyWidget|SomeCustomWidget|AnotherWidget|StatelessWidget|StatefulWidget|State|HookWidget|HookConsumerWidget|WidgetRef|StateProvider|BuildContext|MediaQuery|Navigator|MaterialPageRoute|GoRouter|GoRoute|HomeScreen|Scaffold|AppBar|Center|FloatingActionButton|Icon|Icons|Container|BoxDecoration|BorderRadius|Alignment|Text|TextStyle|num)\b)|(\b\d+\b)|(\b(?:children|height|width|toDouble|sizeOf|of|size|isMobile|isTablet|isDesktop|isPortrait|enabled|build|circular|center|decoration|borderRadius|alignment|child|style|fontSize|override|key|createState|initState|setState|useState|useEffect|print|debugPrint|watch|read|notifier|state|value|onPressed|appBar|body|title|floatingActionButton|add|dependencies|flutter_hooks|hooks_riverpod|push|builder|goNamed|routes|name|path|enableExpand|flex)\b)/g;

function highlightDartLine(line: string): React.ReactNode {
  const trimmed = line.trimStart();
  if (trimmed.startsWith('//')) {
    return <span className="text-[#6B7280] italic">{line}</span>;
  }

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  DART_TOKEN_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyCounter = 0;

  while ((match = DART_TOKEN_REGEX.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <span key={`t-${keyCounter++}`} className="text-[#E2E8F0]">
          {line.slice(lastIndex, match.index)}
        </span>
      );
    }

    const token = match[0];
    let color = '#34D399';
    let extraClass = '';

    if (match[1] || match[2]) {
      color = '#FCA5A5';
    } else if (match[3]) {
      color = '#6B7280';
      extraClass = 'italic';
    } else if (match[4]) {
      color = '#C084FC';
    } else if (match[5]) {
      color = '#60A5FA';
    } else if (match[6]) {
      color = '#F59E0B';
    } else if (token === 'enabled') {
      color = '#F472B6';
      extraClass = 'font-bold';
    }

    nodes.push(
      <span key={`m-${keyCounter++}`} className={extraClass} style={{ color }}>
        {token}
      </span>
    );

    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    nodes.push(
      <span key={`e-${keyCounter++}`} className="text-[#E2E8F0]">
        {line.slice(lastIndex)}
      </span>
    );
  }

  return nodes.length > 0 ? nodes : <span>&nbsp;</span>;
}

interface MacCodeWindowProps {
  title: string;
  code: string;
  showCopy?: boolean;
  className?: string;
}

export const MacCodeWindow: React.FC<MacCodeWindowProps> = ({
  title,
  code,
  showCopy = false,
  className = '',
}) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const lines = code.trimEnd().split('\n');

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore clipboard fallback issues
    }
    SoundHelper.play('sounds/tap2.mp3');
    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`flex h-full w-full flex-col overflow-hidden rounded-[13px] border border-[#262833] bg-[#14151A] ${className}`}
      style={{ boxShadow: '0 6px 14px rgba(15, 23, 42, 0.14)' }}
    >
      <div className="flex items-center px-3 pt-[9px] pr-[10px] pb-[7px]">
        <div className="flex items-center gap-[5px]">
          <span className="h-[9px] w-[9px] rounded-full bg-[#FF5F56]" />
          <span className="h-[9px] w-[9px] rounded-full bg-[#FFBD2E]" />
          <span className="h-[9px] w-[9px] rounded-full bg-[#27C93F]" />
        </div>
        <span className="ml-[10px] min-w-0 flex-1 truncate text-[10.5px] font-medium text-[#8E92A4]">
          {title}
        </span>
        {showCopy && (
          <button
            type="button"
            onClick={handleCopy}
            className="flex cursor-pointer items-center gap-1 rounded-lg px-2 py-[3px] transition-colors duration-150"
            style={{
              backgroundColor: copied ? 'rgba(6, 95, 70, 0.5)' : 'rgba(255, 255, 255, 0.08)',
              border: `1px solid ${
                copied ? 'rgba(52, 211, 153, 0.5)' : 'rgba(255, 255, 255, 0.12)'
              }`,
            }}
          >
            {copied ? (
              <Check size={11} className="text-[#34D399]" />
            ) : (
              <Copy size={11} className="text-[#D4D4D8]" />
            )}
            <span
              className="text-[10px] font-semibold"
              style={{ color: copied ? '#34D399' : '#D4D4D8' }}
            >
              {copied ? 'Copied' : 'Copy'}
            </span>
          </button>
        )}
      </div>
      <div className="h-px w-full bg-[#22242E]" />
      <div className="no-scrollbar flex-1 overflow-auto px-[10px] pt-2 pb-[10px]">
        <div className="flex flex-col">
          {lines.map((line, i) => (
            <div key={i} className="flex items-start py-px font-mono">
              <span className="w-[22px] shrink-0 select-none text-[10.5px] leading-[1.4] text-[#525866]">
                {i + 1}
              </span>
              <pre className="m-0 flex-1 font-mono text-[11px] leading-[1.4] whitespace-pre-wrap break-words">
                {highlightDartLine(line)}
              </pre>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface PostLikeButtonProps {
  isLiked: boolean;
  count: number;
  onTap: () => void;
}

export const PostLikeButton: React.FC<PostLikeButtonProps> = ({ isLiked, count, onTap }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      onClick={onTap}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex cursor-pointer items-center gap-[5px] rounded-[20px] px-[11px] py-[6.5px] transition-all duration-150"
      style={{
        backgroundColor: isLiked ? '#FFF1F2' : hovered ? '#F8F8FB' : '#FFFFFF',
        border: `1px solid ${isLiked ? '#FDA4AF' : hovered ? '#D4D4DE' : '#E6E6EE'}`,
        boxShadow: isLiked ? '0 2px 8px rgba(225, 29, 72, 0.14)' : 'none',
      }}
    >
      <Heart
        size={15}
        className={isLiked ? 'animate-heart-burst text-[#E11D48]' : 'text-[#52525B]'}
        fill={isLiked ? '#E11D48' : 'none'}
      />
      <span
        className="text-[11.8px] font-bold tabular-nums"
        style={{ color: isLiked ? '#E11D48' : '#27272A' }}
      >
        {count}
      </span>
    </button>
  );
};

interface PostStatPillProps {
  icon: React.ReactNode;
  label: string;
}

export const PostStatPill: React.FC<PostStatPillProps> = ({ icon, label }) => {
  return (
    <div className="flex items-center gap-1 rounded-[20px] border border-[#EEEEF4] bg-[#F8F8FB] px-2 py-[6px]">
      <span className="flex items-center text-[#71717A]">{icon}</span>
      <span className="text-[11px] font-semibold text-[#52525B]">{label}</span>
    </div>
  );
};

interface PostActionPillButtonProps {
  icon: React.ReactNode;
  label: string;
  accent: string;
  filled: boolean;
  onTap: () => void;
}

export const PostActionPillButton: React.FC<PostActionPillButtonProps> = ({
  icon,
  label,
  accent,
  filled,
  onTap,
}) => {
  const [hovered, setHovered] = useState(false);

  const bgColor = filled
    ? hovered
      ? accent
      : mixWithWhite(accent, 0.1)
    : hovered
      ? mixWithWhite(accent, 0.08)
      : '#FFFFFF';

  const fgColor = filled && hovered ? '#FFFFFF' : accent;

  return (
    <button
      type="button"
      onClick={onTap}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex cursor-pointer items-center gap-1 rounded-[20px] px-[10px] py-[6.5px] transition-all duration-150"
      style={{
        backgroundColor: bgColor,
        border: `1px solid ${hexWithAlpha(accent, 0.35)}`,
        color: fgColor,
      }}
    >
      <span className="flex items-center">{icon}</span>
      <span className="text-[11.2px] font-semibold">{label}</span>
    </button>
  );
};

interface PostBulletSectionCardProps {
  title: string;
  icon: React.ReactNode;
  accent: string;
  items: string[];
}

export const PostBulletSectionCard: React.FC<PostBulletSectionCardProps> = ({
  title,
  icon,
  accent,
  items,
}) => {
  return (
    <div className="w-full rounded-[15px] border border-[#ECECF2] bg-[#FAFAFD] p-[14px]">
      <div className="flex items-center gap-2">
        <div
          className="flex h-6 w-6 items-center justify-center rounded-[7px]"
          style={{ backgroundColor: mixWithWhite(accent, 0.12), color: accent }}
        >
          {icon}
        </div>
        <h4 className="text-[13.5px] font-bold text-[#1e1e1e]">{title}</h4>
      </div>
      <div className="mt-[10px] flex flex-col gap-[7px]">
        {items.map((point, idx) => (
          <div key={idx} className="flex items-start gap-2">
            <CheckCircle2
              size={14}
              className="mt-[2px] shrink-0"
              style={{ color: accent }}
            />
            <span className="text-[12.4px] leading-[1.4] text-[#3F3F46]">{point}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
