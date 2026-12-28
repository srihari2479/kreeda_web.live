import { DataCard } from "@/components/art/data-card";
import type { ArtName } from "@/components/art/art";
import { Heading } from "./heading";
import { Icon, type IconName } from "./icon";

export type Module = { name: string; icon: IconName } & (
  | { art: ArtName }
  | { image: { src: string; alt: string } }
);

type Props = {
  lead: string;
  accent: string;
  modules: readonly Module[];
  footnote?: string;
};

/**
 * Six modules sized to fit on one screen: 2 x 3 on phones, 3 x 2 from large screens.
 * Tile height follows the viewport height, so short laptop screens still show all six.
 */
export function ModuleGrid({ lead, accent, modules, footnote }: Props) {
  return (
    <section className="section-y">
      <div className="shell">
        <Heading lead={`${lead} `} accent={accent} size="lg" className="text-center text-navy !text-[clamp(1.6rem,4.6svh,2.75rem)] [&>span]:inline" />
        <ul className="mt-[2.5svh] grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
          {modules.map((m) => (
            <li key={m.name} className="flex flex-col items-center gap-1.5 rounded-3xl border border-line bg-white p-2 lg:flex-row lg:gap-5 lg:p-3">
              <div className="h-[clamp(7rem,19svh,13rem)] shrink-0 aspect-[3/4] lg:h-[clamp(11rem,34svh,19rem)]">
                {"art" in m ? (
                  <DataCard name={m.art} className="h-full" />
                ) : (
                  <img src={m.image.src} alt={m.image.alt} loading="lazy" className="size-full rounded-2xl object-cover" />
                )}
              </div>
              <h3 className="flex flex-col items-center gap-3 text-center text-sm font-bold text-navy lg:items-start lg:text-left lg:text-xl">
                <Icon name={m.icon} className="hidden size-11 rounded-xl bg-orange/10 p-2.5 text-orange lg:block" />
                {m.name}
              </h3>
            </li>
          ))}
        </ul>
        {footnote && <p className="mt-2 text-center text-xs text-slate">{footnote}</p>}
      </div>
    </section>
  );
}
