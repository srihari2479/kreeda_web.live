import { Anchor, Castle, Compass, Crown, Flame, Gem, PawPrint, Shield } from "lucide-react";
import type { TeamId } from "@/content/icl";
import { cn } from "@/lib/cn";

const marks = {
  vizag: Anchor, deccan: Castle, amarawathi: Shield, warangal: PawPrint,
  rayalaseema: Compass, nizamabad: Flame, godavari: Crown, mahabubnagar: Gem,
} satisfies Record<TeamId, typeof Anchor>;

/** Coded team badge. Placeholder until the official team logos are supplied. */
export function Crest({ team, state, className }: { team: TeamId; state: string; className?: string }) {
  const Mark = marks[team];
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-t-xl rounded-b-[45%] text-white",
        state === "Andhra" ? "bg-gradient-to-b from-amber to-flame" : "bg-gradient-to-b from-azure to-blue",
        className,
      )}
    >
      <Mark className="size-1/2" strokeWidth={2} />
    </span>
  );
}
