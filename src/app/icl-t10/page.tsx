import type { Metadata } from "next";
import { IclView } from "@/features/icl/icl-view";

export const metadata: Metadata = { title: "ICL T10" };

export default function Page() {
  return <IclView />;
}
