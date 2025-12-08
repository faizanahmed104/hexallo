"use client";

import Image from "next/image";
import { SectionHeader } from "../exclusive/SectionHeader";
import { useEffect, useRef, useState } from "react";
import { EXPLORE_GHANA, ExploreCardItem } from "./constant";

function ExploreCard({ item }: { item: ExploreCardItem }) {
  return (
    <article
      className={`
        relative
        overflow-hidden
        rounded-xl md:rounded-[18px]
        shadow-[0_8px_24px_rgba(0,0,0,0.12)] md:shadow-[0_18px_60px_rgba(0,0,0,0.16)]
        h-[200px] md:h-[230px]
        min-w-[280px] md:min-w-0
        ${item.layoutClass}
      `}
    >
      <Image
        src={item.image}
        alt={item.title}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 280px, (max-width: 1280px) 50vw, 33vw"
      />

      <div className="absolute left-2.5 top-2.5 md:left-3.5 md:top-3.5 rounded-full bg-white/95 px-2 py-0.5 md:px-2.5 md:py-[3px] text-[9px] md:text-[10px] font-semibold text-[#2D3134] shadow-[0_4px_12px_rgba(0,0,0,0.12)] md:shadow-[0_8px_20px_rgba(0,0,0,0.15)]">
        {item.rating}
      </div>

      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 via-black/10 to-transparent px-3 pb-2.5 pt-7 md:px-4 md:pb-3.5 md:pt-8">
        <p className="text-[11px] md:text-[12px] font-medium text-white/80">
          {item.title}
        </p>
        <p className="mt-0.5 text-[9px] md:text-[10px] font-normal text-white/70">
          {item.label}
        </p>
      </div>
    </article>
  );
}

export function ExploreGhanaSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    setShowLeftArrow(container.scrollLeft > 10);
    setShowRightArrow(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 10
    );
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    checkScroll();
    container.addEventListener("scroll", checkScroll);
    window.addEventListener("resize", checkScroll);

    return () => {
      container.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = 300;
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="mt-12 flex flex-col max-[640px]:px-4 md:mt-20 lg:mt-[105px] w-full rounded-[16px] md:rounded-3xl bg-surface pt-[38px]">
      <SectionHeader title="Explore Ghana" />

      <div className="relative md:hidden mt-4">
        {showLeftArrow && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/95 rounded-full p-2 shadow-lg"
            aria-label="Scroll left"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        )}

        <div
          ref={scrollContainerRef}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory hide-scrollbar"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {EXPLORE_GHANA.map((item) => (
            <div key={item.id} className="snap-start">
              <ExploreCard item={item} />
            </div>
          ))}
        </div>

        {showRightArrow && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/95 rounded-full p-2 shadow-lg"
            aria-label="Scroll right"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        )}

        <div className="flex justify-center gap-1.5 mt-4">
          {EXPLORE_GHANA.map((_, idx) => (
            <div key={idx} className="w-1.5 h-1.5 rounded-full bg-gray-300" />
          ))}
        </div>
      </div>

      <div className="hidden md:grid mt-5 grid-cols-3 gap-4 auto-rows-[230px]">
        {EXPLORE_GHANA.map((item) => (
          <ExploreCard key={item.id} item={item} />
        ))}
      </div>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
