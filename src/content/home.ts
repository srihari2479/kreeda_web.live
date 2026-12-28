import type { ArtName } from "@/components/art/art";
import { players } from "./images";

type ArchCard = { art: ArtName } | { src: string; alt: string };

/** Alternates data graphics and photos. 12 entries fill the 36-card wheel three times. */
export const archCards: ArchCard[] = [
  { art: "score" }, players.fastBowler, { art: "wagon" }, players.womanBatter,
  { art: "table" }, players.wicketkeeper, { art: "pitch" }, players.divingCatch,
  { art: "worm" }, players.turfCricket, { art: "ring" }, players.trophyTeam,
];

export const pillars = [
  {
    name: "Play",
    href: "/play/",
    who: "Players, teams, fans",
    image: players.turfCricket,
    chips: ["Matches", "Scoring", "Tournaments"],
  },
  {
    name: "Enterprise",
    href: "/enterprise/",
    who: "Leagues, academies, organizers",
    image: players.trophyTeam,
    chips: ["CRM", "Ticketing", "Finance"],
  },
  {
    name: "Intelligence & Media",
    href: "/intelligence/",
    who: "Coaches, broadcasters, sponsors",
    image: players.wicketkeeper,
    chips: ["AI analysis", "Highlights", "Live"],
  },
] as const;

export const marqueeTop = [
  { image: players.womanBatter, tag: "Batting" },
  { image: players.fastBowler, tag: "Bowling" },
  { image: players.wicketkeeper, tag: "Keeping" },
];

export const marqueeBottom = [
  { image: players.divingCatch, tag: "Fielding" },
  { image: players.turfCricket, tag: "Turf matches" },
  { image: players.trophyTeam, tag: "Finals" },
];

export const steps = [
  { title: "Create", points: ["Teams and squads", "Format and rules", "Fixtures"], art: "table" },
  { title: "Score", points: ["Ball by ball", "Live scorecards", "Share a link"], art: "score" },
  { title: "Stream", points: ["YouTube at launch", "Score on screen", "Replays"], art: "live" },
  { title: "Analyse", points: ["Wagon wheel", "Pitch map", "Player reports"], art: "wagon" },
] as const;

export const lifecycle = ["Plan", "Register", "Organize", "Execute", "Engage", "Measure"] as const;
