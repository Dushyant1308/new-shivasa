"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { clients } from "@/lib/data";

/** Horizontally scrolling logo strip with page dots; auto-advances until the user interacts. */
export default function ClientCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      setPages(Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.05)));
      const max = el.scrollWidth - el.clientWidth;
      const p = max <= 0 ? 0 : Math.round((el.scrollLeft / max) * (Math.ceil(el.scrollWidth / el.clientWidth - 0.05) - 1));
      setPage(p);
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const goTo = (p: number) => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: pages <= 1 ? 0 : (max * p) / (pages - 1), behavior: "smooth" });
  };

  useEffect(() => {
    if (paused || pages <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => goTo((page + 1) % pages), 3500);
    return () => clearInterval(id);
  });

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)}>
      <div className="bg-mist py-10">
        <div
          ref={track}
          className="mx-auto flex max-w-7xl snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 [scrollbar-width:none] lg:px-8"
          aria-label="Our clients"
          role="list"
        >
          {clients.map((c) => (
            <div
              key={c.slug}
              role="listitem"
              className={`flex h-32 shrink-0 snap-start items-center justify-center rounded-2xl bg-white p-4 shadow-[0_4px_10px_rgba(0,0,0,0.12)] ${
                c.wide ? "w-80" : "w-52"
              }`}
            >
              <Image
                src={`/images/clients/${c.slug}.png`}
                alt={c.name}
                width={c.wide ? 300 : 180}
                height={100}
                className="max-h-24 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
      {pages > 1 && (
        <div className="mt-6 flex justify-center gap-2">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show client group ${i + 1}`}
              aria-current={i === page}
              className={`h-2.5 w-2.5 rounded-full transition ${i === page ? "bg-brand" : "bg-brand/25 hover:bg-brand/50"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
