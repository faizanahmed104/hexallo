import Image from "next/image";
import { CardProps } from "./types";

export function Card({ card }: CardProps) {
  return (
    <article
      className="
        relative
        w-full
        h-[260px] sm:h-[300px] lg:h-[361px]
        overflow-hidden
        rounded-[18px]
        shadow-[0_18px_60px_rgba(0,0,0,0.18)]
      "
    >
      {/* Background image */}
      <Image
        src={card.image}
        alt={card.title}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw,
               (max-width: 1280px) 50vw,
               25vw"
      />

      {/* Subtle global gradient from bottom to top */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/35 via-black/5 to-transparent" />

      {/* Bottom overlay panel */}
      <div
        className="
          absolute inset-x-0 bottom-0
          rounded-b-[16px]
          bg-black/40
          px-3.5 sm:px-4 lg:px-[18px]
          pb-3.5 sm:pb-4 lg:pb-[18px]
          pt-4 sm:pt-[18px] lg:pt-5
        "
      >
        <h3
          className="
            font-sans
            text-[12px] sm:text-[13px]
            font-semibold
            leading-[1.3]
            text-white
          "
        >
          {card.title}
        </h3>
        <p
          className="
            mt-1.5
            max-w-[260px]
            font-sans
            text-[11px]
            leading-[1.4]
            text-white/85
          "
        >
          {card.description}
        </p>
      </div>
    </article>
  );
}
