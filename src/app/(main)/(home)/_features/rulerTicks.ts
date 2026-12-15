/** Tape-measure ticks down the right of the hero arch: a long tick every 85 units, short ones between. */
export function rulerTicks(): { y: number; length: number }[] {
  const ticks: { y: number; length: number }[] = [];
  for (let y = 170; y <= 510; y += 17) ticks.push({ y, length: y % 85 === 0 ? 10 : 5 });
  return ticks;
}
