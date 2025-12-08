import Image from "next/image";

interface SectionHeaderProps {
  title: string;
  showArrow?: boolean;
  onArrowClick?: () => void;
  className?: string;
}

export function SectionHeader({
  title,
  showArrow = true,
  onArrowClick,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`mb-4 flex items-center gap-1 ${className}`}>
      <h2 className="font-sans text-[18px] font-bold leading-[1.3] text-[#2D3134]">
        {title}
      </h2>

      {showArrow && (
        <button
          type="button"
          onClick={onArrowClick}
          className="flex h-7 w-[30px] rotate-90 items-center justify-center px-[9px] py-[11px] cursor-pointer"
          aria-label="View more"
        >
          <Image
            src="/images/home/expand-more.svg"
            alt="More"
            width={18}
            height={18}
            className="-rotate-90 w-4 h-3"
          />
        </button>
      )}
    </div>
  );
}
