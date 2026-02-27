const player = {
  name: "De Bruyne",
  position: "Midfielder",
  goals: 8,
  assists: 25,
  matchesPlayed: 35,
};

function addPerformanceScore(player) {
  const performance = (player.goals + player.assists) / player.matchesPlayed;

  const roundedPerformance = Number(performance.toFixed(2));

  player.performancePerMatch = roundedPerformance;
  player.isKeyPlayer = roundedPerformance >= 1.0;

  console.log(player);
}

addPerformanceScore(player);
