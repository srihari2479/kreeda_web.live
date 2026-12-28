"use client";

import { LazyMotion, domAnimation, m, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { DataCard } from "@/components/art/data-card";
import type { ArtName } from "@/components/art/art";
import { Button } from "@/components/ui/button";
import { cta } from "@/content/site";
import { PhoneScreen } from "./phone-screen";

/* The phone is drawn at this size and scaled down to fit shorter screens. */
const PHONE = { width: 308, height: 640 };
/* Header, button and breathing room that share the screen with the phone. */
const RESERVED_HEIGHT = 190;

/* x: resting distance of the card's centre from the phone's centre, in px on a 1280px screen. */
const floating: { art: ArtName; x: number; top: string; tilt: number; lean: number }[] = [
  { art: "score", x: -300, top: "0%", tilt: 10, lean: -5 },
  { art: "wagon", x: -400, top: "34.5%", tilt: 14, lean: -2 },
  { art: "table", x: -285, top: "69%", tilt: 9, lean: 4 },
  { art: "pitch", x: 300, top: "0%", tilt: -10, lean: 5 },
  { art: "ring", x: 400, top: "34.5%", tilt: -14, lean: 2 },
  { art: "worm", x: 285, top: "69%", tilt: -9, lean: -4 },
];

/** Sizes of the phone and cards for the current window. */
function useStageFit() {
  const [fit, setFit] = useState({ scale: 1, spread: 1, cardWidth: 149, reach: 500, compact: false, narrow: false });
  useEffect(() => {
    let last = { width: 0, height: 0 };
    const measure = () => {
      const width = document.documentElement.clientWidth;
      /* A phone's address bar sliding away changes the height mid-scroll; ignore it so nothing jumps. */
      if (width === last.width && Math.abs(window.innerHeight - last.height) < 120) return;
      last = { width, height: window.innerHeight };
      /* On narrow screens the phone gives up some width so the cards can sit beside it. */
      const compact = width < 640;
      const byHeight = Math.max(0.55, (window.innerHeight - RESERVED_HEIGHT) / PHONE.height);
      const scale = Math.min(1, byHeight, compact ? (width * 0.66) / PHONE.width : 1);
      const cardWidth = Math.min(149 * scale, Math.max(66, width * 0.22));
      setFit({
        scale,
        spread: Math.min(1.15, Math.max(0.85, width / 1280)),
        cardWidth,
        /* Furthest a card centre may sit from the middle without leaving the screen. */
        reach: width / 2 - cardWidth / 2 - 8,
        compact,
        narrow: width < 1024,
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  return fit;
}

type CardProps = (typeof floating)[number] &
  ReturnType<typeof useStageFit> & { row: number; progress: MotionValue<number>; still: boolean };

/*
 * Wide screens: all cards deal out together from behind the phone.
 * Narrow screens: there is no room behind it, so they slide in from the screen edges,
 * one pair at a time from the top, and never cross the middle of the phone.
 */
function FloatingCard({ art, x, top, tilt, lean, row, progress, still, spread, cardWidth, reach, compact, narrow }: CardProps) {
  const side = Math.sign(x);
  const distance = side * Math.min(Math.abs(x) * spread, reach);
  const start = 0.22 + row * 0.12;
  const range = narrow ? [start, start + 0.22] : [0.22, 0.66];
  const move = useTransform(progress, range, [narrow ? side * (reach + cardWidth * 1.6) : 0, distance]);
  const rotate = useTransform(progress, range, [narrow ? side * 24 : 0, lean]);
  const rotateY = useTransform(progress, range, [0, narrow ? 0 : tilt]);
  const size = useTransform(progress, range, [narrow ? 0.85 : 0.6, 1]);
  const opacity = useTransform(progress, narrow ? [start, start + 0.1] : [0.18, 0.34], [0, 1]);

  return (
    <div className={`pointer-events-none absolute left-1/2 ${compact ? "z-20" : ""}`} style={{ top, width: cardWidth, marginLeft: -cardWidth / 2 }}>
      <m.div
        className="will-change-transform"
        style={still ? { x: distance, rotate: lean, rotateY: narrow ? 0 : tilt } : { x: move, rotate, rotateY, scale: size, opacity }}
      >
        <DataCard name={art} className="shadow-[0_30px_50px_-20px_rgb(0_0_0/0.7)]" />
      </m.div>
    </div>
  );
}

/**
 * One screen: the phone rises into the middle of the ground and stays pinned
 * while six stat cards deal out from behind it.
 */
export function AppShowcase() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion() ?? false;
  const fit = useStageFit();
  const { scale } = fit;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const progress = useSpring(scrollYProgress, fit.narrow ? { stiffness: 320, damping: 42, restDelta: 0.001 } : { stiffness: 140, damping: 30, restDelta: 0.001 });

  const lift = useTransform(progress, [0, 0.45], [90, 0]);
  const grow = useTransform(progress, [0, 0.45], [0.86, 1]);
  const ground = useTransform(progress, [0.1, 0.75], [0.75, 1]);
  const buttonY = useTransform(progress, [0.54, 0.68], [24, 0]);
  const buttonOpacity = useTransform(progress, [0.54, 0.68], [0, 1]);

  return (
    <LazyMotion features={domAnimation} strict>
      <section ref={ref} className="relative bg-navy motion-safe:h-[220svh]">
        {/* Jump target: lands where the cards are already dealt. */}
        <span id="app" aria-hidden className="absolute top-0 motion-safe:top-[66svh]" />

        <div className="night relative flex min-h-svh flex-col items-center justify-center gap-6 overflow-hidden pb-6 pt-20 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh">
          <m.svg aria-hidden viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" style={still ? undefined : { scale: ground }} className="absolute inset-0 size-full overflow-visible text-white/10">
            <g fill="none" stroke="currentColor" strokeWidth="2">
              <ellipse cx="500" cy="350" rx="470" ry="320" />
              <ellipse cx="500" cy="350" rx="300" ry="200" strokeDasharray="6 12" />
              <rect x="440" y="120" width="120" height="460" />
              <path d="M410 190h180M410 510h180" />
            </g>
          </m.svg>

          <div className="shell relative flex justify-center [perspective:1200px]" style={{ height: PHONE.height * scale }}>
            {floating.map((card, i) => (
              <FloatingCard key={card.art} {...card} row={i % 3} {...fit} progress={progress} still={still} />
            ))}
            <m.div style={still ? undefined : { y: lift, scale: grow }} className="relative z-10 shrink-0">
              <div style={{ width: PHONE.width * scale, height: PHONE.height * scale }}>
                <div
                  style={{ width: PHONE.width, height: PHONE.height, transform: `scale(${scale})` }}
                  className="origin-top-left rounded-[3rem] border-[3px] border-orange bg-ink p-2.5 shadow-[0_0_90px_-10px_rgb(47_111_228/0.65)]"
                >
                  <PhoneScreen />
                </div>
              </div>
            </m.div>
          </div>

          <m.div style={still ? undefined : { y: buttonY, opacity: buttonOpacity }} className="relative z-10">
            <Button href={cta.start.href}>Score your first match</Button>
          </m.div>
        </div>
      </section>
    </LazyMotion>
  );
}
