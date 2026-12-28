import Link from "next/link";
import { cta, nav, site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="night grain relative overflow-hidden">
      <div className="shell relative z-10 py-10">
        <div className="flex flex-col items-start justify-between gap-7 border-b border-white/10 pb-8 lg:flex-row lg:items-center">
          <p className="display title-lg">
            Every ball counts.<span className="block text-orange">Put yours on record.</span>
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href={cta.start.href}>{cta.start.label}</Button>
            <Button href={cta.demo.href} variant="outline">{cta.demo.label}</Button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-7 pt-8 md:flex-row md:items-center">
          <Logo onDark className="w-56" />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-white/70">
            {[...nav, { label: "Contact", href: "/contact/" }].map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">{item.label}</Link>
            ))}
          </nav>
        </div>
        <p className="mt-7 text-sm text-white/45">© 2027 {site.name} Sports. Made in India.</p>
      </div>
    </footer>
  );
}
