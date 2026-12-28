import { Trophy } from "lucide-react";
import { Crest } from "@/components/league/crest";
import { SeasonCalendar } from "@/components/league/season-calendar";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { PageHero } from "@/components/ui/page-hero";
import { dates, iclSite, snapshot, teams } from "@/content/icl";

export function IclView() {
  return (
    <>
      <PageHero lead="ICL T10" accent="Season 1." actions={<Button href={iclSite}>Visit iclt10.in</Button>}>
        <SeasonCalendar />
      </PageHero>

      <section className="night">
        <dl className="shell grid grid-cols-2 gap-8 py-8 text-center lg:grid-cols-4">
          {snapshot.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-2 font-bold text-white/70">{s.label}</dt>
              <dd className="display title-xl text-orange">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="shell section-y">
        <Heading lead="Eight teams." accent="Two states." size="lg" className="text-center text-navy" />
        <ul className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-4">
          {teams.map((t) => (
            <li key={t.id} className="min-w-0 rounded-3xl border border-line bg-white px-2 py-5 text-center sm:p-6">
              <Crest team={t.id} state={t.state} className="mx-auto size-20" />
              <h3 className="mt-4 text-[clamp(0.75rem,3.9vw,1rem)] font-bold break-words text-navy">{t.name}</h3>
              <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold text-white ${t.state === "Andhra" ? "bg-orange" : "bg-blue"}`}>{t.state}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="aurora grain section-y relative">
        <div className="shell relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_320px]">
          <div>
            <Heading lead="Road to" accent="the final." size="lg" className="text-navy" />
            <ol className="mt-7 space-y-3">
              {dates.map((d) => (
                <li key={d.name} className="glass flex items-center justify-between gap-4 rounded-2xl px-4 py-5 sm:px-6">
                  <span className="text-lg font-bold text-navy">{d.name}</span>
                  <span className="whitespace-nowrap font-bold text-orange">{d.when}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="night mx-auto flex aspect-[3/4] w-full max-w-80 flex-col items-center justify-center rounded-3xl text-center shadow-2xl">
            <Trophy aria-hidden className="size-24 text-amber" strokeWidth={1.3} />
            <p className="display title-xl mt-8">₹1 Cr</p>
            <p className="mt-3 font-bold text-white/70">Prize pool</p>
          </div>
        </div>
      </section>
    </>
  );
}
