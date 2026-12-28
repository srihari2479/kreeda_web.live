import { DataCard } from "@/components/art/data-card";
import type { ArtName } from "@/components/art/art";

/** `focus` is a CSS object-position that keeps a face on the uncovered left side. */
export type HandCard = { art: ArtName } | { src: string; alt: string; focus?: string };

const STEP_DEG = 14;

/** Overlapping cards fanned like a hand of playing cards. Later cards sit on top. */
export function CardHand({ cards }: { cards: readonly HandCard[] }) {
  const middle = (cards.length - 1) / 2;

  return (
    <div className="hand relative mx-auto aspect-[100/70] w-full max-w-2xl">
      {cards.map((card, i) => (
        <div
          key={i}
          className="hand-card"
          style={{ "--angle": `${(i - middle) * STEP_DEG}deg`, "--delay": `${0.5 + i * 0.08}s` } as React.CSSProperties}
        >
          {"art" in card ? (
            <DataCard name={card.art} />
          ) : (
            <img src={card.src} alt={card.alt} className="aspect-[3/4] w-full rounded-2xl object-cover" style={{ objectPosition: card.focus }} />
          )}
        </div>
      ))}
    </div>
  );
}
