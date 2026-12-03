import { BufferGeometry, Float32BufferAttribute } from "three";
import type { TorsoProfile } from "@/types/garment3d";
import { dressFormPoint } from "./dressFormPoint";

const SEGMENTS = 112;
const BODY_ROWS = 90;
const SHOULDER_ROWS = 36;

/** Lofts the sculpted dress-form torso (`dressFormPoint`) from hem to neck as one closed surface (theta = 0 faces front). */
export function buildTorsoGeometry(profile: TorsoProfile): BufferGeometry {
  const rowYs: number[] = [];
  for (let i = 0; i <= BODY_ROWS; i++) rowYs.push(profile.hemY + ((profile.shoulderY - profile.hemY) * i) / BODY_ROWS);
  for (let i = 1; i <= SHOULDER_ROWS; i++) rowYs.push(profile.shoulderY + ((profile.neckY - profile.shoulderY) * i) / SHOULDER_ROWS);

  const positions: number[] = [];
  const uvs: number[] = [];
  rowYs.forEach((rowY, row) => {
    for (let column = 0; column <= SEGMENTS; column++) {
      const theta = -Math.PI + (Math.PI * 2 * column) / SEGMENTS;
      positions.push(...dressFormPoint(profile, theta, rowY));
      uvs.push(column / SEGMENTS, row / (rowYs.length - 1));
    }
  });

  const indices: number[] = [];
  const stride = SEGMENTS + 1;
  for (let row = 0; row < rowYs.length - 1; row++) {
    for (let column = 0; column < SEGMENTS; column++) {
      const a = row * stride + column;
      const b = a + stride;
      indices.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
