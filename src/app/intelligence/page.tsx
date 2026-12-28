import type { Metadata } from "next";
import { IntelligenceView } from "@/features/intelligence/intelligence-view";

export const metadata: Metadata = { title: "Intelligence and Media" };

export default function Page() {
  return <IntelligenceView />;
}
