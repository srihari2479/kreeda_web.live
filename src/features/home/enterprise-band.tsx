import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { cta } from "@/content/site";
import { CommandCentre } from "@/features/enterprise/command-centre";
import { Lifecycle } from "@/features/enterprise/lifecycle";

export function EnterpriseBand() {
  return (
    <section className="aurora grain section-y relative">
      <div className="shell relative z-10">
        <div className="grid items-center gap-4 lg:gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="reveal">
            <Heading lead="Run the league" accent="from one screen." className="text-navy max-lg:!text-[clamp(1.6rem,8vw,2.4rem)]" />
            <div className="mt-3 flex flex-wrap gap-2 max-[379px]:flex-nowrap max-[379px]:*:px-3 max-[379px]:*:text-xs lg:mt-9 lg:gap-4">
              <Button href={cta.demo.href}>{cta.demo.label}</Button>
              <Button href="/enterprise/" variant="ghost">See all modules</Button>
            </div>
          </div>
          <div className="reveal reveal-2"><CommandCentre compact /></div>
        </div>
        <div className="reveal mt-3 lg:mt-8"><Lifecycle /></div>
      </div>
    </section>
  );
}
