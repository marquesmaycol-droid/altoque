import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  showBadge?: boolean;
  size?: 'sm' | 'md';
  onClick?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  showBadge = true,
  size = 'md',
  onClick,
}) => {
  const iconSize = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const wordSize = size === 'sm' ? 'text-[19px]' : 'text-[22px]';

  const content = (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <img
        src="/images/logo-icon.png"
        alt="altoque"
        referrerPolicy="no-referrer"
        className={`${iconSize} rounded-[10px] object-cover shrink-0 shadow-[0_2px_6px_rgba(70,72,229,0.25)]`}
      />
      <span className="inline-flex items-center gap-2">
        <span
          className={`font-display font-extrabold tracking-[-0.03em] text-[#14172B] leading-none ${wordSize}`}
        >
          altoque
        </span>
        {showBadge && !compact && (
          <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full border border-[#D7DCEB] bg-[#F4F6FB] text-[9px] font-bold tracking-[0.06em] text-[#3B4258] uppercase leading-none">
            VENTAS AL INSTANTE
          </span>
        )}
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4648E5] rounded-xl cursor-pointer"
      >
        {content}
      </button>
    );
  }

  return content;
};
