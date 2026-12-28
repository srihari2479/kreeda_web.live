import { cn } from "@/lib/cn";

/* March 2027 starts on a Monday. Matches run from the 15th to the 25th; the auction is on the 5th. */
const days = Array.from({ length: 31 }, (_, i) => i + 1);
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function SeasonCalendar() {
  return (
    <figure className="glass mx-auto w-full max-w-md rounded-3xl p-5 text-navy sm:p-7">
      <figcaption className="flex items-baseline justify-between gap-2 whitespace-nowrap">
        <span className="text-xl font-extrabold sm:text-2xl">March 2027</span>
        <span className="text-sm font-bold text-orange">Match window</span>
      </figcaption>
      <div className="mt-5 grid grid-cols-7 gap-1.5 text-center">
        {weekdays.map((d) => <span key={d} className="pb-1 text-xs text-slate">{d}</span>)}
        {days.map((day) => (
          <span
            key={day}
            className={cn(
              "grid aspect-square place-items-center rounded-lg text-sm font-bold",
              day >= 15 && day <= 25 ? "bg-orange text-white" : day === 5 ? "bg-navy text-white" : "bg-white",
            )}
          >
            {day}
          </span>
        ))}
      </div>
      <div className="mt-5 flex gap-5 text-sm font-bold">
        <span className="flex items-center gap-2"><i className="size-3 rounded bg-navy" />Auction</span>
        <span className="flex items-center gap-2"><i className="size-3 rounded bg-orange" />Matches</span>
      </div>
    </figure>
  );
}
