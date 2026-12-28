"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cta, nav } from "@/content/site";
import { cn } from "@/lib/cn";
import { Logo } from "./logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <div
        className={cn(
          "pointer-events-auto mx-auto flex h-16 max-w-[1400px] items-center justify-between rounded-2xl px-3 transition-[background,box-shadow] duration-300 sm:px-5",
          (scrolled || open) && "glass",
        )}
      >
        <Link href="/" className="shrink-0"><Logo className="w-36 sm:w-44" /></Link>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="grid size-11 place-items-center rounded-full sm:absolute sm:left-1/2 sm:-translate-x-1/2"
        >
          <span className="relative block h-3 w-7">
            <span className={cn("absolute left-0 top-0 h-0.5 w-full bg-navy transition-transform duration-300", open && "translate-y-[5px] rotate-45")} />
            <span className={cn("absolute bottom-0 left-0 h-0.5 w-full bg-navy transition-transform duration-300", open && "-translate-y-[5px] -rotate-45")} />
          </span>
        </button>

        <Link href={cta.demo.href} className="hidden rounded-lg bg-navy px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue sm:block">
          {cta.demo.label}
        </Link>
      </div>

      <nav
        id="site-menu"
        aria-label="Main"
        inert={!open}
        className={cn(
          "mx-auto mt-2 flex w-fit max-w-full flex-col items-center gap-1 rounded-3xl bg-ink/95 p-3 text-white transition-all duration-300 ease-out-expo md:flex-row md:rounded-full",
          open ? "pointer-events-auto opacity-100" : "-translate-y-3 opacity-0",
        )}
      >
        {[...nav, { label: "Contact", href: "/contact/" }].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            aria-current={pathname === item.href ? "page" : undefined}
            className="rounded-full px-5 py-2.5 font-bold transition-colors hover:bg-white/10 aria-[current=page]:bg-orange"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
