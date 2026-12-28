import { commandStats, commandTasks } from "@/content/enterprise";
import { Art } from "@/components/art/art";
import { cn } from "@/lib/cn";

/** Wireframe of the organizer dashboard, filled with ICL T10 season figures and sample progress. */
/** `compact` drops the chart and tightens rows below large screens, to fit a one-screen section. */
export function CommandCentre({ compact = false }: { compact?: boolean }) {
  return (
    <figure className="glass overflow-hidden rounded-3xl p-3 text-ink">
      <div className={cn("flex items-center gap-2 px-2 pb-3", compact && "max-lg:pb-2 max-[379px]:hidden")}>
        {["bg-flame", "bg-amber", "bg-azure"].map((c) => <span key={c} className={`size-2.5 rounded-full ${c}`} />)}
        <figcaption className="ml-2 text-sm font-bold">Command centre preview</figcaption>
      </div>
      <dl className={cn("grid gap-2", compact ? "grid-cols-4" : "grid-cols-2 min-[380px]:grid-cols-4")}>
        {commandStats.map((s) => (
          <div key={s.label} className={cn("min-w-0 rounded-xl bg-white p-2 sm:p-3", compact && "max-lg:sm:py-1.5")}>
            <dt className="text-[11px] text-slate sm:text-xs">{s.label}</dt>
            <dd className={cn("font-extrabold text-navy sm:text-3xl", compact ? "text-lg min-[380px]:text-2xl" : "text-2xl")}>{s.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-2 grid gap-2 sm:grid-cols-[1.3fr_1fr]">
        <ul className={cn("rounded-xl bg-white", compact ? "space-y-1.5 p-3 max-[379px]:space-y-1 max-[379px]:p-2 max-lg:col-span-full lg:space-y-4 lg:p-5" : "space-y-4 p-5")}>
          {commandTasks.map((t) => (
            <li key={t.dept}>
              <div className="flex justify-between text-sm font-bold"><span>{t.dept}</span><span>{t.done}%</span></div>
              <div className="mt-1.5 h-2 rounded-full bg-line"><div className="h-full rounded-full bg-gradient-to-r from-azure to-orange" style={{ width: `${t.done}%` }} /></div>
            </li>
          ))}
        </ul>
        <div className={cn("h-56 rounded-xl bg-white", compact && "max-lg:hidden")}><Art name="worm" /></div>
      </div>
    </figure>
  );
}
