import { players } from "./images";

export const aiModules = [
  { name: "Batting patterns", icon: "trend", art: "wagon" },
  { name: "Bowling lengths", icon: "pin", art: "pitch" },
  { name: "Match momentum", icon: "chart", art: "worm" },
  { name: "Win probability", icon: "sparkles", art: "ring" },
  { name: "Scoring feed", icon: "radio", art: "score" },
  { name: "Team comparison", icon: "users", art: "table" },
] as const;

export const media = [
  { name: "Live", image: players.turfCricket, soon: false },
  { name: "Highlights", image: players.divingCatch, soon: false },
  { name: "Player stories", image: players.womanBatter, soon: false },
  { name: "Kreeda OTT", image: players.wicketkeeper, soon: true },
] as const;
