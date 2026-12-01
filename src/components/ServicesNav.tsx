"use client";

import { useEffect, useState } from "react";
import { services } from "@/lib/data";

/** Sticky "SERVICES" menu that highlights whichever service section is in view. */
export default function ServicesNav() {
  const [active, setActive] = useState(services[0].id);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    services.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav aria-label="Services" className="overflow-hidden rounded-b-3xl shadow-[0_2px_10px_rgba(0,0,0,0.1)]">
      <p className="bg-white py-4 text-center text-xl font-bold text-brand">SERVICES</p>
      <ul className="divide-y divide-white bg-brand text-white">
        {services.map((s) => {
          const on = s.id === active;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={on ? "true" : undefined}
                className={`flex items-center gap-3 px-6 py-5 text-[17px] transition hover:bg-brand-dark ${on ? "font-bold" : ""}`}
              >
                <svg viewBox="0 0 20 20" className={`h-5 w-5 shrink-0 ${on ? "" : "invisible"}`} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <circle cx="10" cy="10" r="8" />
                  <path d="M8.5 6.5L12 10l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {s.menu}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
