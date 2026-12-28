import { players } from "./images";

/** Hero hand, dealt left to right; the last card is on top. */
export const heroHand = [
  { art: "worm" },
  { src: players.womanBatter.wide, alt: players.womanBatter.alt, focus: "64% 50%" },
  { art: "table" },
  { src: players.divingCatch.wide, alt: players.divingCatch.alt, focus: "96% 50%" },
  { art: "score" },
] as const;

export const playModules = [
  { name: "Match centre", icon: "calendar", art: "score" },
  { name: "Digital scoring", icon: "pencil", art: "pitch" },
  { name: "Player profiles", icon: "user", image: players.womanBatter },
  { name: "Tournament hub", icon: "trophy", art: "table" },
  { name: "Run tracking", icon: "trend", art: "worm" },
  { name: "Live streaming", icon: "radio", image: players.turfCricket },
] as const;

export const formats = ["League", "Knockout", "Hybrid", "Points table", "Net run rate", "Certificates"] as const;
