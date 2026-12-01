"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "@/lib/data";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);

  const links = (dark: boolean) =>
    navLinks.map((l) => {
      const active = pathname.startsWith(l.href);
      return (
        <Link
          key={l.href}
          href={l.href}
          aria-current={active ? "page" : undefined}
          onClick={() => setOpen(false)}
          className={`text-[17px] transition ${
            dark ? "text-ink hover:text-brand" : "text-white/90 hover:text-white"
          } ${active ? (dark ? "text-brand font-semibold" : "font-semibold text-white") : ""}`}
        >
          {l.label}
        </Link>
      );
    });

  const logo = (
    <Link href="/" className="block rounded-md bg-white p-1 shadow-sm" aria-label="Shivasa Enterprise home">
      <Image src="/images/logo.png" alt="Shivasa Enterprise" width={90} height={68} className="h-12 w-auto" preload />
    </Link>
  );

  const toggle = (dark: boolean) => (
    <button
      type="button"
      onClick={() => setOpen((o) => !o)}
      className={`md:hidden rounded p-2 ${dark ? "text-ink" : "text-white"}`}
      aria-expanded={open}
      aria-controls="mobile-nav"
      aria-label="Toggle menu"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
        {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
      </svg>
    </button>
  );

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {isHome ? (
        <>
          <div className="hidden bg-brand md:block">
            <div className="mx-auto flex max-w-7xl items-center px-6 py-1.5 lg:px-8">{logo}</div>
          </div>
          <div className="bg-white">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
              <Link href="/" className="text-3xl font-bold tracking-wide sm:text-4xl">
                SHIVASA
              </Link>
              <nav className="hidden items-center gap-12 md:flex" aria-label="Main">{links(true)}</nav>
              {toggle(true)}
            </div>
          </div>
        </>
      ) : (
        <div className="bg-brand">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 lg:px-8">
            {logo}
            <nav className="hidden items-center gap-12 md:flex" aria-label="Main">{links(false)}</nav>
            {toggle(false)}
          </div>
        </div>
      )}
      {open && (
        <nav id="mobile-nav" className="flex flex-col gap-4 border-t border-neutral-200 bg-white px-6 py-5 md:hidden" aria-label="Mobile">
          {links(true)}
        </nav>
      )}
    </header>
  );
}
