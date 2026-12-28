import { cn } from "@/lib/cn";
import { Art, type ArtName } from "./art";

/** A data graphic on a card surface. Size it from outside; it keeps a 3:4 shape. */
export function DataCard({ name, className, style }: { name: ArtName; className?: string; style?: React.CSSProperties }) {
  return (
    <div style={style} className={cn("card-face aspect-[3/4] overflow-hidden rounded-2xl", className)}>
      <Art name={name} />
    </div>
  );
}
