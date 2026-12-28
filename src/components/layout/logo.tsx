import { site } from "@/content/site";
import { cn } from "@/lib/cn";

export function Logo({ onDark, className }: { onDark?: boolean; className?: string }) {
  return (
    <img
      src={`/images/brand/logo-${onDark ? "light" : "dark"}.webp`}
      alt={`${site.name}: ${site.tagline}`}
      width={640}
      height={122}
      className={cn("h-auto w-44", className)}
    />
  );
}
