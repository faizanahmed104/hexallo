"use client";

import { Card } from "./Card";
import { SectionHeader } from "../section-header";
import type { ImageCardRowProps } from "./types";
import { useEffect, useRef, useState } from "react";

export function ImageCardRow({
  title,
  cards,
  className = "",
  columns = { sm: 2, xl: 4 },
  showArrow = true,
  onArrowClick,
  mobileLayout = "grid", 
}: ImageCardRowProps & { mobileLayout?: "grid" | "slider" }) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const gridClasses = [
    "grid gap-4 sm:gap-5 lg:gap-[24px]",
    columns.sm && `sm:grid-cols-${columns.sm}`,
    columns.md && `md:grid-cols-${columns.md}`,
    columns.lg && `lg:grid-cols-${columns.lg}`,
    columns.xl && `xl:grid-cols-${columns.xl}`,
  ]
    .filter(Boolean)
    .join(" ");

  const checkScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    setShowLeftArrow(container.scrollLeft > 10);
    setShowRightArrow(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 10
    );
  };

  useEffect(() => {
    if (mobileLayout !== "slider") return;

    const container = scrollContainerRef.current;
    if (!container) return;

    checkScroll();
    container.addEventListener("scroll", checkScroll);
    window.addEventListener("resize", checkScroll);

    return () => {
      container.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [mobileLayout]);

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
    <section className={`mt-12 sm:mt-16 lg:mt-[72px] w-full ${className}`}>
      <SectionHeader
        title={title}
        showArrow={showArrow}
        onArrowClick={onArrowClick}
      />

      {mobileLayout === "slider" ? (
        <>
          {/* Mobile Slider Layout */}
          <div className="relative sm:hidden mt-6">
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
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory hide-scrollbar"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {cards.map((card) => (
                <div key={card.id} className="snap-start min-w-[280px]">
                  <Card card={card} />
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
              {cards.map((_, idx) => (
                <div
                  key={idx}
                  className="w-1.5 h-1.5 rounded-full bg-gray-300"
                />
              ))}
            </div>
          </div>

          {/* Desktop Grid Layout */}
          <div className={`hidden sm:grid mt-6 lg:mt-6 ${gridClasses}`}>
            {cards.map((card) => (
              <Card key={card.id} card={card} />
            ))}
          </div>

          <style jsx>{`
            .hide-scrollbar::-webkit-scrollbar {
              display: none;
            }
          `}</style>
        </>
      ) : (
        /* Grid Layout for all screens */
        <div className={`mt-6 lg:mt-6 ${gridClasses}`}>
          {cards.map((card) => (
            <Card key={card.id} card={card} />
          ))}
        </div>
      )}
    </section>
  );
}

export * from "./types";
