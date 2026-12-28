import Link from "next/link";
import { cn } from "@/lib/cn";

const variants = {
  primary: "btn-crease text-white",
  ghost: "border border-navy/20 bg-white/60 text-navy transition-colors hover:bg-white",
  outline: "border border-white/25 text-white transition-colors hover:bg-white/10",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

export function Button({ href, children, variant = "primary", className }: Props) {
  return (
    <Link
      href={href}
      className={cn("inline-flex min-h-12 items-center justify-center rounded-lg px-7 font-bold", variants[variant], className)}
    >
      {children}
    </Link>
  );
}
