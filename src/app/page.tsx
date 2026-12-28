import { AppShowcase } from "@/features/home/app-showcase";
import { EnterpriseBand } from "@/features/home/enterprise-band";
import { Hero } from "@/features/home/hero";
import { HowItWorks } from "@/features/home/how-it-works";
import { LeagueBand } from "@/features/home/league-band";
import { MatchDay } from "@/features/home/match-day";
import { Pillars } from "@/features/home/pillars";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AppShowcase />
      <Pillars />
      <MatchDay />
      <HowItWorks />
      <EnterpriseBand />
      <LeagueBand />
    </>
  );
}
