import { Art } from "@/components/art/art";
import { Button } from "@/components/ui/button";
import { archCards } from "@/content/home";
import { cta } from "@/content/site";

const CARD_COUNT = 36;
const STEP_DEG = 360 / CARD_COUNT;
/** Only cards near the top take part in the opening fan; the rest are already in place. */
const FAN_LIMIT_DEG = 60;

/** Endlessly turning arch of cards. Pure CSS, so it plays before JavaScript arrives. */
export function Hero() {
  return (
    <section className="aurora grain relative flex min-h-[max(100svh,720px)] flex-col overflow-hidden pt-24">
      <div className="arch relative z-10">
        <div className="arch-wheel">
          {Array.from({ length: CARD_COUNT }, (_, i) => {
            const card = archCards[i % archCards.length];
            // Signed angle from the top of the wheel, from -180 to 180.
            const angle = ((i * STEP_DEG + 180) % 360) - 180;
            const fans = Math.abs(angle) <= FAN_LIMIT_DEG;
            return (
              <div
                key={i}
                aria-hidden={i >= archCards.length}
                data-fan={fans || undefined}
                className="arch-card card-face overflow-hidden rounded-2xl shadow-[0_24px_44px_-22px_rgb(6_27_80/0.5)]"
                style={{ "--angle": `${angle}deg`, "--delay": `${Math.abs(angle) / 300}s` } as React.CSSProperties}
              >
                {"art" in card ? (
                  <Art name={card.art} />
                ) : (
                  <img src={card.src} alt={i < archCards.length ? card.alt : ""} className="size-full object-cover" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="hero-copy relative z-30 flex flex-1 flex-col items-center justify-center px-5 pb-36 text-center">
        <h1 className="display text-[clamp(2.8rem,6.6vw,5.2rem)] text-navy">
          Cricket
          <span className="block text-orange">lives here.</span>
        </h1>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button href={cta.start.href}>{cta.start.label}</Button>
          <Button href="/enterprise/" variant="ghost">Explore Enterprise</Button>
        </div>
      </div>

      {/* The boundary: a navy dome that leads into the next section. */}
      <a href="#app" className="absolute bottom-0 left-1/2 z-20 flex h-32 w-[170vw] -translate-x-1/2 justify-center rounded-[50%_50%_0_0/100%_100%_0_0] bg-navy pt-8 text-sm font-bold text-orange md:w-[120vw]">
        Scroll to explore
      </a>
    </section>
  );
}
