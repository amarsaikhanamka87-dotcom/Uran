/** Dotted gold border along the deel's curved hem (x from 86 to 214 on the 300-wide figure). */
export function deelHemDots(): { x: number; y: number }[] {
  const dots: { x: number; y: number }[] = [];
  for (let x = 86; x <= 214; x += 10) {
    const t = (x - 150) / 78;
    dots.push({ x, y: 516 + 7 * (1 - t * t) - 7 });
  }
  return dots;
}
