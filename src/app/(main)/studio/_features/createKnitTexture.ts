import { CanvasTexture, RepeatWrapping } from "three";

/** Small procedural jersey texture (fine vertical ribs) used as a bump map. Browser only. */
export function createKnitTexture(): CanvasTexture | null {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const context = canvas.getContext("2d");
  if (!context) return null;

  context.fillStyle = "#808080";
  context.fillRect(0, 0, 64, 64);
  for (let x = 0; x < 64; x += 4) {
    for (let y = 0; y < 64; y += 4) {
      context.fillStyle = (x + y) % 8 === 0 ? "#a0a0a0" : "#8c8c8c";
      context.beginPath();
      context.ellipse(x + 2, y + 2, 1.4, 2, 0, 0, Math.PI * 2);
      context.fill();
    }
  }

  const texture = new CanvasTexture(canvas);
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  // UVs are in metres of fabric (pattern scale): about 7 mm ribs across, 16 mm loops along the grain.
  texture.repeat.set(140, 60);
  return texture;
}
