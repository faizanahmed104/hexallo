"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DEAL_CARDS } from "./constant";

export function BlazingDealsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const calculateTimeLeft = () => {
    const end = new Date();
    end.setDate(end.getDate() + 2);
    end.setHours(end.getHours() + 6);
    end.setMinutes(end.getMinutes() + 5);
    end.setSeconds(end.getSeconds() + 30);

    const diff = +end - +new Date();

    if (diff <= 0)
      return { days: "00", hours: "00", minutes: "00", seconds: "00" };

    return {
      days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0"),
      hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(
        2,
        "0"
      ),
      minutes: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0"),
      seconds: String(Math.floor((diff / 1000) % 60)).padStart(2, "0"),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollLeft = () =>
    scrollContainerRef.current?.scrollBy({ left: -367, behavior: "smooth" });

  const scrollRight = () =>
    scrollContainerRef.current?.scrollBy({ left: 367, behavior: "smooth" });

  return (
    <section className="w-full px-4 pt-20 md:px-0 font-montserrat">
      <div className="w-full">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          {/* LEFT SIDE – unchanged */}
          <div className="flex flex-col justify-center space-y-10 lg:w-[30%]">
            <div className="space-y-6">
              <h2 className="text-[18px] font-semibold leading-tight text-[#2D3134]">
                Blazing Deals
              </h2>
              <p className="text-[11.9px] leading-[15px] text-[#5B5F62]">
                Don’t miss our most exciting limited-time offers and new-user
                specials.
              </p>
              <button className="rounded-full bg-[#2D3134] px-8 py-3.5 text-sm font-medium text-white shadow-xl transition hover:bg-[#1e2123]">
                Explore Offers Now
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-[12px] font-medium leading-tight text-[#D00E28]">
                Offer ends in…
              </p>
              <div className="grid grid-cols-4 gap-2.5">
                {[
                  { value: timeLeft.days, label: "Days" },
                  { value: timeLeft.hours, label: "Hr" },
                  { value: timeLeft.minutes, label: "Mins" },
                  { value: timeLeft.seconds, label: "Sec" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex h-[70px] w-[71px] flex-col items-center justify-center rounded-[10px] bg-white pt-[18px] pr-3.5 pb-[18px] pl-3.5 shadow-card"
                  >
                    <span className="text-[24px] font-extrabold leading-tight text-textHex-black">
                      {item.value}
                    </span>
                    <span className="mt-1 text-[12px] font-normal leading-[120%] text-textHex-black">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE – slider now can stretch to the right edge */}
          <div className="relative lg:w-[70%]">
            <div className="relative w-full">
              {/* Left nav */}
              <button
                onClick={scrollLeft}
                className="absolute left-15 top-1/2 z-20 flex h-[33.56px] w-[33.56px] -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0px_3.26px_11.4px_0.81px_rgba(0,0,0,0.16)] transition hover:scale-110"
              >
                <ChevronLeft className="text-[#B6B6B6]" />
              </button>

              {/* Right nav */}
              <button
                onClick={scrollRight}
                className="absolute right-4 top-1/2 z-20 flex h-[33.56px] w-[33.56px] -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0px_3.26px_11.4px_0.81px_rgba(0,0,0,0.16)] transition hover:scale-110"
              >
                <ChevronRight className="text-[#B6B6B6]" />
              </button>

              {/* Slider */}
              <div
                ref={scrollContainerRef}
                className="flex gap-3.5 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide pl-6 pr-40"
                style={{ scrollbarWidth: "none" }}
              >
                {DEAL_CARDS. map((card, index) => (
                  <div
                    key={card.id}
                    className={`flex h-[381px] w-[354px] shrink-0 flex-col items-center justify-center rounded-2xl text-center snap-center ${
                      card.bgClass
                    } ${
                      index === 0
                        ? "border-[5px] border-[#EFC96D] shadow-[0_2px_10px_rgba(0,0,0,0.08)]"
                        : ""
                    }`}
                    style={{ borderRadius: "12.18px" }}
                  >
                    <div className="flex flex-col items-center space-y-[8.15px] px-[63.53px] pt-[83.08px] pb-[83.08px] font-inter">
                      <h3 className="text-[25px] font-black leading-[120%] tracking-[2%] text-[#1A1A1A]">
                        {card.titleTop}
                        <br />
                        <span className="font-semibold">
                          {card.titleBottom}
                        </span>
                      </h3>
                      <p className="text-[15px] font-bold leading-[120%] tracking-[6%] text-[#1A1A1A] uppercase">
                        {card.subtitle}
                      </p>
                      <div className="text-[25px] font-bold leading-[120%] tracking-[1%] text-[#1A1A1A]">
                        {card.discount}
                      </div>
                      <p className="text-[15px] font-semibold leading-[120%] text-[#1A1A1A] uppercase">
                        {card.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
