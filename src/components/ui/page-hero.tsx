import { Heading } from "./heading";

type Props = {
  lead: string;
  accent: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
};

/** Shared opening for inner pages: aurora, headline, actions, one visual. */
export function PageHero({ lead, accent, actions, children }: Props) {
  return (
    <section className="aurora grain relative overflow-hidden pt-28 pb-10">
      <div className="shell relative z-10 grid items-center gap-8 lg:gap-14 lg:grid-cols-[1fr_1.15fr]">
        <div className="hero-copy">
          <Heading as="h1" lead={lead} accent={accent} />
          {actions && <div className="mt-9 flex flex-wrap gap-4">{actions}</div>}
        </div>
        {children && <div className="hero-copy">{children}</div>}
      </div>
    </section>
  );
}
