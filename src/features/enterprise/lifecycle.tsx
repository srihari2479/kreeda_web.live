import { lifecycle } from "@/content/home";

/** A real sequence, so it is numbered. */
export function Lifecycle() {
  return (
    <ol className="grid grid-cols-3 gap-2 md:gap-3 lg:grid-cols-6">
      {lifecycle.map((stage, i) => (
        <li key={stage} className="relative overflow-hidden rounded-2xl bg-navy p-2.5 pt-3.5 text-white md:p-5 md:pt-10">
          <span aria-hidden className="absolute -right-1 -top-3 text-6xl md:-right-2 md:-top-6 md:text-8xl font-extrabold text-white/10">{i + 1}</span>
          <span className="text-[clamp(0.75rem,3.6vw,1.125rem)] font-bold">{stage}</span>
          <span className="mt-2 block h-1 md:mt-3 rounded-full bg-orange" style={{ width: `${((i + 1) / lifecycle.length) * 100}%` }} />
        </li>
      ))}
    </ol>
  );
}
