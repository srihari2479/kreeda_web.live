/** Every photo. Regenerate the files with scripts/optimize-images.cjs. */
const player = (name: string, alt: string) => ({
  src: `/images/players/${name}.webp`,
  wide: `/images/wide/${name}.webp`,
  alt,
});

export const players = {
  fastBowler: player("fast-bowler", "Fast bowler releasing the ball"),
  womanBatter: player("woman-batter", "Batter finishing a drive"),
  wicketkeeper: player("wicketkeeper", "Wicketkeeper taking the ball behind the stumps"),
  divingCatch: player("diving-catch", "Fielder diving to take a catch"),
  turfCricket: player("turf-cricket", "Friends playing box cricket in the evening"),
  trophyTeam: player("trophy-team", "Team lifting a trophy"),
};
