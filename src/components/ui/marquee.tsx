import { cn } from "@/lib/cn";

/** Endless row. The list is rendered twice so a -50% shift loops without a jump. */
export function Marquee({ children, reverse }: { children: React.ReactNode; reverse?: boolean }) {
  return (
    <div className="marquee-mask overflow-hidden py-2">
      <div className={cn("flex w-max", reverse ? "animate-marquee-right" : "animate-marquee-left")}>
        <div className="flex gap-4 pr-4">{children}</div>
        <div className="flex gap-4 pr-4" aria-hidden>{children}</div>
      </div>
    </div>
  );
}
