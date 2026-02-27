const players = [
  {
    name: "Messi",
    position: "Forward",
    age: 36,
    goals: 25,
    assists: 15,
    matches: 34,
    yellowCards: 2,
  },
  {
    name: "Ronaldo",
    position: "Forward",
    age: 39,
    goals: 30,
    assists: 10,
    matches: 38,
    yellowCards: 4,
  },
  {
    name: "Neymar",
    position: "Forward",
    age: 32,
    goals: 18,
    assists: 20,
    matches: 32,
    yellowCards: 3,
  },
  {
    name: "De Bruyne",
    position: "Midfielder",
    age: 33,
    goals: 8,
    assists: 25,
    matches: 35,
    yellowCards: 1,
  },
  {
    name: "Kante",
    position: "Midfielder",
    age: 33,
    goals: 2,
    assists: 5,
    matches: 36,
    yellowCards: 0,
  },
  {
    name: "Van Dijk",
    position: "Defender",
    age: 33,
    goals: 5,
    assists: 3,
    matches: 33,
    yellowCards: 2,
  },
  {
    name: "Alisson",
    position: "Goalkeeper",
    age: 31,
    goals: 0,
    assists: 1,
    matches: 37,
    yellowCards: 0,
  },
];

function generateRankingReport(minMatches, players) {
  let list = [];

  for (let i = 0; i < players.length; i++) {
    if (players[i].matches >= minMatches) {
      let performance =
        (players[i].goals + players[i].assists) / players[i].matches;
      performance = Number(performance.toFixed(2));

      let efficiency =
        performance - (players[i].yellowCards / players[i].matches) * 10;
      efficiency = Number(efficiency.toFixed(2));

      list.push({
        name: players[i].name,
        goals: players[i].goals,
        performanceScore: performance,
        efficiencyScore: efficiency,
      });
    }
  }

  list.sort(function (a, b) {
    if (b.efficiencyScore !== a.efficiencyScore)
      return b.efficiencyScore - a.efficiencyScore;

    if (b.performanceScore !== a.performanceScore)
      return b.performanceScore - a.performanceScore;

    if (b.goals !== a.goals) return b.goals - a.goals;

    return 0;
  });

  console.log("XẾP HẠNG ĐỘI BÓNG\n");

  for (let i = 0; i < list.length; i++) {
    console.log(
      i +
        1 +
        ". " +
        list[i].name +
        " - Efficiency: " +
        list[i].efficiencyScore.toFixed(2) +
        " | Performance: " +
        list[i].performanceScore.toFixed(2) +
        " | Goals: " +
        list[i].goals,
    );
  }

  console.log("\nTổng số cầu thủ xếp hạng:", list.length);

  if (list.length > 0) {
    console.log("Cầu thủ xuất sắc nhất:", list[0].name);

    let sum = 0;
    let count = list.length < 3 ? list.length : 3;

    for (let i = 0; i < count; i++) {
      sum += list[i].efficiencyScore;
    }

    let avg = (sum / count).toFixed(2);

    console.log("Trung bình efficiency top 3:", avg);
  }
}

generateRankingReport(30, players);
