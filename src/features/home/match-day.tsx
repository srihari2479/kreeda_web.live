import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Marquee } from "@/components/ui/marquee";
import { marqueeBottom, marqueeTop } from "@/content/home";

function Row({ items }: { items: typeof marqueeTop }) {
  return [...items, ...items].map((item, i) => (
    <figure key={i} className="relative h-[clamp(8rem,20svh,14rem)] w-72 shrink-0 overflow-hidden rounded-2xl shadow-[0_22px_34px_-22px_rgb(6_27_80/0.6)] sm:w-[21rem]">
      <img src={item.image.wide} alt={i < items.length ? item.image.alt : ""} loading="lazy" className="size-full object-cover" />
      <figcaption className="glass absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs font-bold text-navy">{item.tag}</figcaption>
    </figure>
  ));
}

export function MatchDay() {
  return (
    <section className="section-y">
      <Heading lead="If you swing a bat," accent="you're on the board." className="reveal shell text-center text-navy max-md:!text-[clamp(1.6rem,8vw,2.4rem)] md:!text-[clamp(2rem,7svh,4rem)]" />
      <div className="reveal reveal-2 mt-5 space-y-3">
        <Marquee><Row items={marqueeTop} /></Marquee>
        <Marquee reverse><Row items={marqueeBottom} /></Marquee>
      </div>
      <div className="mt-5 flex justify-center">
        <Button href="/play/">See how you play</Button>
      </div>
    </section>
  );
}
