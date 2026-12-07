// Use the same ranked entries on every live leaderboard. The papers decide
// how much of this list is visible without squeezing the rows.
function selectRankRows(data) {
  const sorted = [...data].sort((a, b) => Number(a.rank) - Number(b.rank));
  if (sorted.length <= 10) return sorted;

  const selected = new Set();
  for (let i = 0; i < 6; i++) selected.add(i);
  for (let i = sorted.length - 3; i < sorted.length; i++) selected.add(i);

  const mine = sorted.findIndex(player => player.is_you === true);
  if (mine >= 0) selected.add(mine);

  const rows = [];
  let previous = -1;
  for (const index of [...selected].sort((a, b) => a - b)) {
    if (index > previous + 1) rows.push({ gap: true });
    rows.push(sorted[index]);
    previous = index;
  }
  return rows;
}
