import type { IconName } from "@/components/ui/icon";

export const topics: { id: string; label: string; icon: IconName }[] = [
  { id: "play", label: "Play", icon: "trophy" },
  { id: "pro", label: "Kreeda Pro", icon: "sparkles" },
  { id: "enterprise", label: "Enterprise demo", icon: "building" },
  { id: "sponsor", label: "Sponsorship", icon: "handshake" },
  { id: "media", label: "Streaming and media", icon: "radio" },
  { id: "general", label: "Something else", icon: "message" },
];
