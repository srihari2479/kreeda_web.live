import { ChartColumn, CirclePlay, ClipboardList, Users } from "lucide-react";
import { players } from "@/content/images";
import { cn } from "@/lib/cn";

/* Sample match, kept internally consistent: 86 runs off 6.3 overs is a run rate of 13.2. */
const balls = ["1", "4", "0", "6", "W", "2"];
const batters = [
  { name: "Batter A", runs: 42, balls: 18, strike: true },
  { name: "Batter B", runs: 27, balls: 13, strike: false },
];
const overs = [9, 14, 8, 19, 12, 17];
const tabs = [
  { label: "Score", Icon: ClipboardList },
  { label: "Teams", Icon: Users },
  { label: "Watch", Icon: CirclePlay },
  { label: "Stats", Icon: ChartColumn },
];

/** The app's live match screen, built in markup so it stays sharp at any size. */
export function PhoneScreen() {
  return (
    <div role="img" aria-label="Kreeda app showing a live match: Team A 86 for 2 after 6.3 overs" className="flex h-full flex-col overflow-hidden rounded-[2.4rem] bg-mist text-ink">
      <div className="relative flex h-8 shrink-0 items-center justify-between px-6 text-[11px] font-bold">
        <span>9:41</span>
        <span className="absolute left-1/2 top-1.5 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
        <span className="flex items-end gap-0.5" aria-hidden>
          {[4, 6, 8, 10].map((h) => <i key={h} className="w-[3px] rounded-sm bg-ink" style={{ height: h }} />)}
        </span>
      </div>

      <div className="relative mx-3 mt-1 h-36 shrink-0 overflow-hidden rounded-2xl">
        <img src={players.womanBatter.wide} alt="" loading="lazy" className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
        <span className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-full bg-flame px-2.5 py-1 text-[10px] font-bold text-white">
          <i className="size-1.5 animate-pulse rounded-full bg-white" />LIVE
        </span>
        <p className="absolute bottom-2.5 left-3 text-sm font-bold text-white">Team A vs Team B</p>
        <p className="absolute bottom-2.5 right-3 rounded-full bg-white/20 px-2 text-[10px] font-bold text-white backdrop-blur">T10</p>
      </div>

      <div className="mx-3 mt-2.5 rounded-2xl bg-white p-3 shadow-sm">
        <div className="flex items-end justify-between">
          <p className="text-[44px] font-extrabold leading-none text-navy">86<span className="text-orange">/2</span></p>
          <p className="text-right text-[11px] leading-tight text-slate">
            <b className="block text-sm text-navy">6.3 overs</b>Run rate 13.2
          </p>
        </div>
        <div className="mt-3 flex justify-between">
          {balls.map((ball, i) => (
            <span
              key={i}
              className={cn(
                "grid size-8 place-items-center rounded-full text-xs font-bold",
                ball === "W" ? "bg-flame text-white" : ball === "4" || ball === "6" ? "bg-orange text-white" : "bg-azure/15 text-navy",
                i === balls.length - 1 && "ring-2 ring-azure ring-offset-2",
              )}
            >
              {ball}
            </span>
          ))}
        </div>
      </div>

      <ul className="mx-3 mt-2.5 space-y-1.5 rounded-2xl bg-white p-3 text-xs shadow-sm">
        {batters.map((b) => (
          <li key={b.name} className="flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-full bg-navy text-[9px] font-bold text-white">{b.name.at(-1)}</span>
            <span className="font-bold">{b.name}{b.strike && <span className="text-orange"> *</span>}</span>
            <span className="ml-auto font-extrabold text-navy">{b.runs}</span>
            <span className="w-8 text-right text-slate">({b.balls})</span>
          </li>
        ))}
      </ul>

      <div className="mx-3 mt-2.5 flex min-h-0 flex-1 flex-col rounded-2xl bg-white p-3 shadow-sm">
        <p className="text-[11px] font-bold text-navy">Runs per over</p>
        <div className="mt-2 flex min-h-0 flex-1 items-end gap-2">
          {overs.map((runs, i) => (
            <span key={i} className={cn("flex-1 rounded-t-md", i === 3 ? "bg-orange" : "bg-azure/35")} style={{ height: `${(runs / 19) * 100}%` }} />
          ))}
        </div>
      </div>

      <div className="mt-2.5 grid shrink-0 grid-cols-4 border-t border-line bg-white px-2 pt-2 pb-3">
        {tabs.map(({ label, Icon }, i) => (
          <span key={label} className={cn("flex flex-col items-center gap-0.5 text-[10px] font-bold", i === 0 ? "text-orange" : "text-slate")}>
            <Icon aria-hidden className="size-5" />{label}
          </span>
        ))}
      </div>
    </div>
  );
}
