"use client";

import { ChevronLeft, ChevronRight, CircleCheck } from "lucide-react";
import { useState } from "react";
import { Art } from "@/components/art/art";
import { steps } from "@/content/home";
import { cn } from "@/lib/cn";

export function HowItWorks() {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const go = (delta: number) => setIndex((i) => (i + delta + steps.length) % steps.length);

  return (
    <section className="night grain section-y relative">
      <div className="shell relative z-10">
        <h2 className="reveal display title-xl max-lg:!text-4xl">How it <span className="text-orange">works</span></h2>

        <div className="mt-4 grid items-center gap-7 lg:mt-10 lg:gap-12 lg:grid-cols-[1.3fr_1fr]">
          {/* Laptop and phone, showing the current step. */}
          <div className="reveal reveal-2 w-full">
          <div key={step.title} className="relative mx-auto w-full max-w-xl animate-[rise_0.6s_var(--ease-out-expo)]">
            <div className="rounded-t-2xl border-[10px] border-ink bg-mist">
              <div className="grid h-[clamp(8rem,22svh,14rem)] lg:h-[clamp(14rem,40svh,20rem)] grid-cols-[3rem_1fr_1fr] gap-3 p-3">
                <div className="space-y-3 rounded-xl bg-navy p-2">
                  {steps.map((s, i) => <span key={s.title} className={cn("block aspect-square rounded-lg", i === index ? "bg-orange" : "bg-white/15")} />)}
                </div>
                <div className="min-h-0 rounded-xl bg-white"><Art name={step.art} /></div>
                <div className="min-h-0 rounded-xl bg-white"><Art name="worm" /></div>
              </div>
            </div>
            <div className="mx-[-4%] h-3 rounded-b-2xl bg-slate" />
            <div className="absolute -bottom-6 -right-2 h-32 w-16 rounded-2xl border-4 border-ink bg-white shadow-2xl lg:h-64 lg:w-32 lg:rounded-[1.6rem] lg:border-[6px]">
              <Art name={step.art} />
            </div>
          </div>

          </div>

          <div className="reveal reveal-3 glass-dark rounded-3xl p-5 lg:p-8" aria-live="polite">
            <div className="flex gap-2">
              {steps.map((s, i) => (
                <button key={s.title} type="button" onClick={() => setIndex(i)} aria-label={`Show step ${i + 1}: ${s.title}`} className="flex-1 py-2">
                  <span className={cn("block h-1 rounded-full", i <= index ? "bg-orange" : "bg-white/15")} />
                </button>
              ))}
            </div>
            <p className="mt-2 font-bold text-orange lg:mt-6">Step {index + 1}</p>
            <h3 className="display mt-1 text-3xl lg:mt-2 lg:text-4xl">{step.title}</h3>
            <ul className="mt-3 space-y-1.5 lg:mt-6 lg:space-y-3">
              {step.points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm lg:text-lg">
                  <CircleCheck aria-hidden className="size-5 text-orange" />{p}
                </li>
              ))}
            </ul>
            <div className="mt-3 flex justify-end gap-3 lg:mt-8">
              <button type="button" onClick={() => go(-1)} aria-label="Previous step" className="grid size-10 place-items-center rounded-full border lg:size-11 border-white/20 hover:bg-white/10"><ChevronLeft /></button>
              <button type="button" onClick={() => go(1)} aria-label="Next step" className="grid size-10 place-items-center rounded-full border lg:size-11 border-white/20 hover:bg-white/10"><ChevronRight /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
