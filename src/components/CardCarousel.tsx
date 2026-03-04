import { useState, useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import FlipCard from "./FlipCard";
import type { CardData } from "@/data/cards";

interface CardCarouselProps {
  cards: CardData[];
}

const CardCarousel = ({ cards }: CardCarouselProps) => {
  const [current, setCurrent] = useState(0);
  const touchStart = useRef<number | null>(null);
  const touchEnd = useRef<number | null>(null);

  const goTo = useCallback(
    (dir: number) => {
      setCurrent((prev) => {
        const next = prev + dir;
        if (next < 0) return cards.length - 1;
        if (next >= cards.length) return 0;
        return next;
      });
    },
    [cards.length],
  );

  // Keyboard nav
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goTo(-1);
      if (e.key === "ArrowRight") goTo(1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goTo]);

  // Touch handlers
  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.targetTouches[0].clientX;
    touchEnd.current = null;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    touchEnd.current = e.targetTouches[0].clientX;
  };
  const onTouchEnd = () => {
    if (touchStart.current === null || touchEnd.current === null) return;
    const diff = touchStart.current - touchEnd.current;
    if (Math.abs(diff) > 50) {
      goTo(diff > 0 ? 1 : -1);
    }
    touchStart.current = null;
    touchEnd.current = null;
  };

  return (
    <div className="flex w-full flex-col items-center gap-8">
      {/* Card area */}
      <div
        className="relative flex w-full items-center justify-center px-4"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Left arrow */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            goTo(-1);
          }}
          className="absolute left-0 z-10 hidden rounded-full bg-white/10 backdrop-blur-md p-3 text-brand border border-white/20 shadow-xl transition-all hover:bg-white/20 md:flex"
          aria-label="Anterior"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        {/* Card */}
        <div
          className="flex w-full max-w-[560px] justify-center animate-fade-in"
          key={current}
        >
          <FlipCard card={cards[current]} isActive />
        </div>

        {/* Right arrow */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            goTo(1);
          }}
          className="absolute right-0 z-10 hidden rounded-full bg-white/10 backdrop-blur-md p-3 text-brand border border-white/20 shadow-xl transition-all hover:bg-white/20 md:flex"
          aria-label="Siguiente"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Dots */}
      <div className="flex gap-2">
        {cards.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current
                ? "w-8 bg-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]"
                : "w-2 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Tarjeta ${i + 1}`}
          />
        ))}
      </div>

      {/* Counter */}
      <p className="font-body text-sm tracking-widest text-brand/80 drop-shadow-sm">
        {current + 1} / {cards.length}
      </p>
    </div>
  );
};

export default CardCarousel;
