import type { Metadata } from "next";
import { PlayView } from "@/features/play/play-view";

export const metadata: Metadata = { title: "Play" };

export default function Page() {
  return <PlayView />;
}
