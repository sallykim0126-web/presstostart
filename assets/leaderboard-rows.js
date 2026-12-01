// Count players first. Separators only describe skipped ranges.
function selectRankRows(data) {
  const sorted = [...data].sort((a, b) => Number(a.rank) - Number(b.rank));
  if (sorted.length <= 20) return sorted;

  const selected = new Set();
  for (let i = 0; i < 10; i++) selected.add(i);
  for (let i = sorted.length - 5; i < sorted.length; i++) selected.add(i);

  const mine = sorted.findIndex(player => player.is_you === true);
  // Fill the five remaining places near YOU, or near the middle for a visitor.
  const centre = mine < 0 ? Math.floor((sorted.length - 1) / 2) : mine;
  const middle = Array.from({ length: sorted.length - 15 }, (_, i) => i + 10);
  middle.sort((a, b) => Math.abs(a - centre) - Math.abs(b - centre) || a - b);
  for (const index of middle.slice(0, 5)) selected.add(index);

  const rows = [];
  let previous = -1;
  for (const index of [...selected].sort((a, b) => a - b)) {
    if (index > previous + 1) rows.push({ gap: true });
    rows.push(sorted[index]);
    previous = index;
  }
  return rows;
}
