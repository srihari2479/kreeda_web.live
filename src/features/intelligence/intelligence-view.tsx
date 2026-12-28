import { DataCard } from "@/components/art/data-card";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { ModuleGrid } from "@/components/ui/module-grid";
import { PageHero } from "@/components/ui/page-hero";
import { aiModules, media } from "@/content/intelligence";

export function IntelligenceView() {
  return (
    <>
      <PageHero lead="Beyond the" accent="scoreboard." actions={<Button href="/contact/?topic=pro">Join the Pro list</Button>}>
        <div className="mx-auto grid max-w-xl grid-cols-2 gap-5">
          <DataCard name="wagon" className="shadow-2xl" />
          <DataCard name="ring" className="mt-10 shadow-2xl" />
        </div>
      </PageHero>

      <ModuleGrid
        lead="See what"
        accent="the eye misses."
        modules={aiModules}
        footnote="Graphics show sample data. AI estimates are labelled separately from scored data."
      />

      <section id="watch" className="night section-y">
        <div className="shell">
          <Heading lead="Watch" accent="every moment." size="lg" />
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {media.map((m) => (
              <li key={m.name} className="relative h-96 overflow-hidden rounded-3xl">
                <img src={m.image.src} alt={m.image.alt} loading="lazy" className="size-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
                <span className="absolute bottom-5 left-5 text-2xl font-bold">{m.name}</span>
                {m.soon && <span className="absolute right-4 top-4 rounded-full bg-orange px-3 py-1 text-sm font-bold">Coming soon</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
