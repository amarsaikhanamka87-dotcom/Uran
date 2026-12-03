import { Line } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import { useState } from "react";
import { Color, DoubleSide } from "three";
import type { CanvasTexture } from "three";
import type { PieceId } from "@/types/pattern";
import type { GarmentPart } from "../_features/useGarmentGeometry";

type GarmentPartMeshProps = {
  part: GarmentPart;
  fabricHex: string;
  knit: CanvasTexture | null;
  isSelected: boolean;
  onPick: (piece: PieceId) => void;
};

const HIGHLIGHT = "#b8495a";
const DRAG_TOLERANCE_PX = 5;

/**
 * One clickable fabric part: matte knit shader (soft sheen, fine jersey micro-texture, fold shading from the vertex
 * colours), hover/selected glow, its seam lines and stitching (sewn) and its pattern seam/cut lines (flat).
 */
export default function GarmentPartMesh({ part, fabricHex, knit, isSelected, onPick }: GarmentPartMeshProps) {
  const [isHovered, setIsHovered] = useState(false);
  const base = part.finish === "band" ? new Color(fabricHex).multiplyScalar(0.9).getStyle() : fabricHex;
  // Lines are unlit and these factors apply in linear colour, so they are strong to read darker than shaded fabric.
  const stitch = new Color(fabricHex).multiplyScalar(0.22).getStyle();
  const seam = new Color(fabricHex).multiplyScalar(0.16).getStyle();
  const sheen = new Color(fabricHex).lerp(new Color("#ffffff"), 0.55).getStyle();
  const glow = isSelected ? 0.32 : isHovered ? 0.14 : 0;

  const pick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    // A drag (orbiting the camera) is not a click.
    if (event.delta > DRAG_TOLERANCE_PX) return;
    onPick(part.pieceId);
  };

  const hover = (isOver: boolean) => (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setIsHovered(isOver);
    document.body.style.cursor = isOver ? "pointer" : "";
  };

  return (
    <group>
      <mesh geometry={part.geometry} castShadow receiveShadow onClick={pick} onPointerOver={hover(true)} onPointerOut={hover(false)}>
        <meshPhysicalMaterial
          color={base}
          vertexColors
          roughness={0.94}
          sheen={0.5}
          sheenRoughness={0.85}
          sheenColor={sheen}
          specularIntensity={0.25}
          bumpMap={knit ?? undefined}
          bumpScale={part.finish === "band" ? 0.5 : 0.3}
          emissive={HIGHLIGHT}
          emissiveIntensity={glow}
          side={DoubleSide}
        />
      </mesh>
      <group userData={{ showWhen: "sewn" }}>
        {part.seams.map((points, index) => (
          <Line key={`seam-${index}`} points={points} color={seam} lineWidth={0.9} transparent opacity={0.75} />
        ))}
        {part.stitches.map((points, index) => (
          <Line key={index} points={points} color={stitch} lineWidth={1.2} dashed dashSize={0.006} gapSize={0.004} />
        ))}
      </group>
      <group userData={{ showWhen: "flat" }} visible={false}>
        {part.patternLines.map((line, index) =>
          line.isCut ? (
            <Line key={index} points={line.points} color={stitch} lineWidth={1.4} />
          ) : (
            <Line key={index} points={line.points} color={stitch} lineWidth={1.1} dashed dashSize={0.008} gapSize={0.005} />
          ),
        )}
      </group>
    </group>
  );
}
