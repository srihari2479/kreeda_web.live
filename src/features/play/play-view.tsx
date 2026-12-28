import { Button } from "@/components/ui/button";
import { CardHand } from "@/components/ui/card-hand";
import { Heading } from "@/components/ui/heading";
import { ModuleGrid } from "@/components/ui/module-grid";
import { PageHero } from "@/components/ui/page-hero";
import { formats, heroHand, playModules } from "@/content/play";
import { cta } from "@/content/site";

export function PlayView() {
  return (
    <>
      <PageHero
        lead="Your game."
        accent="On record."
        actions={<><Button href={cta.start.href}>{cta.start.label}</Button><Button href="/pricing/" variant="ghost">Compare plans</Button></>}
      >
        <CardHand cards={heroHand} />
      </PageHero>

      <ModuleGrid lead="Everything" accent="on match day." modules={playModules} />

      <section id="tournaments" className="night section-y">
        <div className="shell text-center">
          <Heading lead="Street match" accent="to championship." size="lg" />
          <ul className="mt-7 flex flex-wrap justify-center gap-3">
            {formats.map((f) => <li key={f} className="glass-dark rounded-full px-6 py-3 text-lg font-bold">{f}</li>)}
          </ul>
          <Button href={cta.start.href} className="mt-7">Create your tournament</Button>
        </div>
      </section>
    </>
  );
}
