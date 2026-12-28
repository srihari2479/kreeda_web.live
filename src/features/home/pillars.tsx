import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Heading } from "@/components/ui/heading";
import { pillars } from "@/content/home";

export function Pillars() {
  return (
    <section className="shell section-y">
      <Heading lead="One platform." accent="Three ways in." className="reveal text-center text-navy max-md:!text-[clamp(1.6rem,8vw,2.4rem)] md:!text-[clamp(2rem,6.5svh,3.6rem)]" />
      <div className="mt-5 grid gap-3 md:mt-6 md:grid-cols-3 md:gap-6">
        {pillars.map((p, i) => (
          <Link key={p.name} href={p.href} className={`reveal ${["", "reveal-2", "reveal-3"][i]} group flex rounded-3xl border border-line bg-white p-2.5 md:flex-col md:p-4 transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-2 hover:shadow-2xl`}>
            <div className="relative min-h-28 w-[32%] shrink-0 overflow-hidden rounded-2xl md:h-[clamp(8rem,25svh,18rem)] md:w-auto">
              <img src={p.image.wide} alt={p.image.alt} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
              <ArrowUpRight aria-hidden className="absolute right-2 top-2 size-7 rounded-full bg-white p-1.5 md:right-3 md:top-3 md:size-11 md:p-2.5 text-navy shadow-lg transition-transform duration-300 group-hover:rotate-45" />
            </div>
            <div className="min-w-0 self-center py-1 pl-3 text-navy md:self-auto md:px-3 md:pb-1 md:pt-4">
              <h3 className="display text-[clamp(1.05rem,5.6vw,1.6rem)] break-words md:text-3xl">{p.name}</h3>
              <p className="mt-1 text-xs font-bold text-orange md:mt-2 md:text-base">{p.who}</p>
              <ul className="mt-2 flex flex-wrap gap-1 md:mt-5 md:gap-2">
                {p.chips.map((c) => <li key={c} className="rounded-full bg-mist px-2 py-0.5 text-[11px] md:px-3.5 md:py-1.5 md:text-sm">{c}</li>)}
              </ul>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
