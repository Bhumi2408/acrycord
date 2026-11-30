"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "../Icons";

/** Horizontal card rail with prev/next buttons (used when there are > 2 products). */
export default function ProductScroller({ className, children }) {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = ref.current;
    const update = () =>
      setEdge({
        start: el.scrollLeft <= 4,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  const step = (dir) => {
    const el = ref.current;
    const card = el.querySelector("li");
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? el.clientWidth) + gap), behavior: "smooth" });
  };

  return (
    <div className="relative lg:contents">
      <ul ref={ref} className={className}>
        {children}
      </ul>
      <div className="mt-4 flex justify-end gap-2 lg:absolute lg:left-[6.05cqw] lg:top-[67%] lg:mt-0 lg:justify-start lg:gap-[0.8cqw]">
        {[-1, 1].map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => step(dir)}
            disabled={dir < 0 ? edge.start : edge.end}
            aria-label={dir < 0 ? "Previous products" : "Next products"}
            className="grid size-9 place-items-center rounded-full border border-white/60 text-white transition hover:bg-white hover:text-brand disabled:pointer-events-none disabled:opacity-35 lg:size-[2.4cqw]"
          >
            <ArrowRight className={`size-4 lg:size-[1.2cqw] ${dir < 0 ? "rotate-180" : ""}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
