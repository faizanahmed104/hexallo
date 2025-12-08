import Image from "next/image";
import type { ExclusiveCardData } from "./constant";

export function ExclusiveCard({ card }: { card: ExclusiveCardData }) {
  return (
    <article
      className="
        relative
        w-full
        overflow-hidden
        rounded-[16px]
        h-[220px]
        sm:h-[260px]
        md:h-[316px]
      "
    >
      {/* background image */}
      <Image
        src={card.image}
        alt={card.title}
        fill
        className="object-cover"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 665px"
      />

      {/* bottom overlay block from Figma */}
      <div
        className={
          "absolute inset-x-0 bottom-0 rounded-b-[15px] bg-[#2D3134]/50 px-6 pt-3 pb-4 flex flex-col justify-between"
        }
      >
        <div className="space-y-2.5">
          {/* title */}
          <h3
            className="
              font-sans
              text-[16px]
              font-bold
              leading-[1.2]
              text-white
            "
          >
            {card.title}
          </h3>

          {/* description */}
          <p
            className="
              font-sans
              text-[12px]
              font-medium
              leading-[1.2]
              text-white
            "
          >
            {card.description}
          </p>
        </div>

        {/* CTA */}
        <button
          type="button"
          className="
            inline-flex items-center gap-1.5
            font-sans
            text-[12px]
            font-semibold
            leading-[1.4]
            text-white
            cursor-pointer
          "
        >
          <span>Explore Now</span>
          <span className="text-[12px]">↗</span>
        </button>
      </div>
    </article>
  );
}
