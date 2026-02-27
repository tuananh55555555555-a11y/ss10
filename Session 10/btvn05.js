function generatePlayerSeasonReport(playerName, teamHistory) {
  const player = teamHistory.find((p) => p.name === playerName);

  if (!player) {
    return `Không tìm thấy cầu thủ ${playerName}`;
  }

  const seasons = Object.entries(player.seasons);

  let totalMatches = 0;
  let totalGoals = 0;
  let totalAssists = 0;
  let totalYellowCards = 0;

  let bestSeason = {
    season: "",
    goals: -1,
    assists: -1,
  };

  for (const [seasonName, stats] of seasons) {
    totalMatches += stats.matches;
    totalGoals += stats.goals;
    totalAssists += stats.assists;
    totalYellowCards += stats.yellowCards;

    if (
      stats.goals > bestSeason.goals ||
      (stats.goals === bestSeason.goals && stats.assists > bestSeason.assists)
    ) {
      bestSeason = {
        season: seasonName,
        goals: stats.goals,
        assists: stats.assists,
      };
    }
  }

  return {
    name: player.name,
    position: player.position,
    nationality: player.nationality,
    careerStats: {
      totalMatches,
      totalGoals,
      totalAssists,
      totalYellowCards,
      averageGoalsPerMatch: Number((totalGoals / totalMatches).toFixed(2)),
      averageAssistsPerMatch: Number((totalAssists / totalMatches).toFixed(2)),
      bestSeason,
    },
  };
}
console.log(generatePlayerSeasonReport("Messi", teamHistory));