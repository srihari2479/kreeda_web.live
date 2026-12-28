import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { plans } from "@/content/pricing";
import { cn } from "@/lib/cn";

export function PricingView() {
  return (
    <section className="aurora grain relative pt-28 pb-10">
      <div className="shell relative z-10">
        <Heading as="h1" lead="Start free." accent="Grow when ready." className="text-center text-navy" />
        <ul className="mt-8 grid items-start gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <li key={p.name} className={cn("min-w-0 rounded-3xl p-6 sm:p-8", p.featured ? "night shadow-2xl lg:-translate-y-4" : "glass text-navy")}>
              <h2 className="text-xl font-bold">{p.name}</h2>
              <p className="display mt-3 text-[clamp(2.1rem,11vw,3rem)]">{p.price}</p>
              <ul className="my-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3"><Check aria-hidden className="size-5 shrink-0 text-orange" />{f}</li>
                ))}
              </ul>
              <Button href={p.action.href} variant={p.featured ? "primary" : "ghost"} className="w-full">{p.action.label}</Button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
