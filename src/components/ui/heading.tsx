import { cn } from "@/lib/cn";

type Props = {
  lead: string;
  accent: string;
  as?: "h1" | "h2";
  size?: "xl" | "lg";
  className?: string;
};

/** Two-tone headline. Deliberately has no subtitle: the visual below explains the section. */
export function Heading({ lead, accent, as: Tag = "h2", size = "xl", className }: Props) {
  return (
    <Tag className={cn("display", size === "xl" ? "title-xl" : "title-lg", className)}>
      {lead}
      <span className="block text-orange">{accent}</span>
    </Tag>
  );
}
