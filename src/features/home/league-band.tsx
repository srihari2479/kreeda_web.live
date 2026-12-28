import { Crest } from "@/components/league/crest";
import { Button } from "@/components/ui/button";
import { snapshot, states, teams } from "@/content/icl";

export function LeagueBand() {
  return (
    <section className="night section-y">
      <div className="shell grid items-center gap-4 lg:gap-14 lg:grid-cols-[1fr_1.15fr]">
        <div className="reveal">
          <h2 className="display title-xl whitespace-nowrap max-lg:!text-[clamp(1.6rem,9vw,2.25rem)]">ICL T10<span className="text-orange max-lg:ml-2 lg:block">Season 1</span></h2>
          <p className="mt-2 text-base font-bold text-white/70 lg:mt-6 lg:text-xl">15 to 25 March 2027</p>
          <Button href="/icl-t10/" className="mt-3 lg:mt-9">Meet the league</Button>
        </div>

        <div className="reveal reveal-2 glass-dark rounded-3xl p-2.5 sm:p-4 lg:p-6">
          <div className="grid grid-cols-2 gap-2 lg:gap-4">
            {states.map((state) => (
              <div key={state}>
                <h3 className="px-1 pb-1.5 text-sm font-bold text-white/60 lg:pb-3 lg:text-base">{state}</h3>
                <ul className="space-y-1.5 lg:space-y-2">
                  {teams.filter((t) => t.state === state).map((t) => (
                    <li key={t.id} className="flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-2xl bg-white/[0.07] p-1.5 text-center max-[379px]:min-h-10 max-[379px]:flex-row max-[379px]:justify-start max-[379px]:text-left sm:flex-row sm:justify-start sm:gap-3 sm:text-left lg:p-3 transition-colors hover:bg-white/15">
                      <Crest team={t.id} state={t.state} className="size-7 max-[379px]:size-6 sm:size-9 lg:size-11" />
                      <span className="max-w-full text-[clamp(0.65rem,3.1vw,1rem)] font-bold leading-tight break-words max-[379px]:text-[0.6rem]">{t.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <dl className="mt-2 grid grid-cols-4 border-t border-white/10 pt-2 lg:mt-4 lg:pt-4 text-center">
            {snapshot.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="text-xs text-white/60">{s.label}</dt>
                <dd className="text-xl font-extrabold whitespace-nowrap text-orange sm:text-2xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
