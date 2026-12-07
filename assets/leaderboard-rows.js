// Use the same ranked entries on every live leaderboard. The papers decide
// how much of this list is visible without squeezing the rows.
function selectRankRows(data) {
  const sorted = [...data].sort((a, b) => Number(a.rank) - Number(b.rank));
  if (sorted.length <= 15) return sorted;

  const selected = new Set();
  for (let i = 0; i < 10; i++) selected.add(i);

  const mine = sorted.findIndex(player => player.is_you === true);
  const tailCount = mine >= 10 && mine < sorted.length - 5 ? 4 : 5;
  for (let i = sorted.length - tailCount; i < sorted.length; i++) selected.add(i);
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
