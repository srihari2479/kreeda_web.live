import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Icon } from "@/components/ui/icon";
import { PageHero } from "@/components/ui/page-hero";
import { crmModules, services } from "@/content/enterprise";
import { cta } from "@/content/site";
import { CommandCentre } from "./command-centre";
import { Lifecycle } from "./lifecycle";

export function EnterpriseView() {
  return (
    <>
      <PageHero lead="One command centre." accent="Every department." actions={<Button href={cta.demo.href}>{cta.demo.label}</Button>}>
        <CommandCentre />
      </PageHero>

      <section className="shell section-y">
        <Heading lead="Concept" accent="to championship." size="lg" className="text-navy" />
        <div className="mt-7"><Lifecycle /></div>
      </section>

      <section className="night section-y">
        <div className="shell">
          <Heading lead={`${crmModules.length} modules.`} accent="One login." size="lg" />
          <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {crmModules.map(([name, icon]) => (
              <li key={name} className="glass-dark min-w-0 rounded-2xl p-3.5 transition-colors hover:bg-white/15">
                <Icon name={icon} className="size-8 text-orange" />
                <span className="mt-6 block text-[clamp(0.8rem,3.9vw,1rem)] font-bold break-words">{name}</span>
              </li>
            ))}
            <li className="grid place-items-center rounded-2xl bg-orange p-5 text-center font-bold">Role-based access</li>
          </ul>
        </div>
      </section>

      <section className="shell section-y">
        <Heading lead="Pick your" accent="partnership." size="lg" className="text-center text-navy" />
        <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(([name, icon]) => (
            <li key={name} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-6">
              <Icon name={icon} className="size-12 rounded-xl bg-navy p-2.5 text-white" />
              <span className="text-lg font-bold text-navy">{name}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
