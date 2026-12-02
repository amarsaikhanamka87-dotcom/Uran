import type { PieceId } from "@/types/pattern";
import type { useGarmentGeometry } from "../_features/useGarmentGeometry";
import { useKnitTexture } from "../_features/useKnitTexture";
import ExplodablePart from "./ExplodablePart";
import GarmentPartMesh from "./GarmentPartMesh";

type GarmentModelProps = {
  garment: ReturnType<typeof useGarmentGeometry>;
  fabricHex: string;
  isExploded: boolean;
  selectedPiece: PieceId | null;
  onPick: (piece: PieceId) => void;
};

export default function GarmentModel({ garment, fabricHex, isExploded, selectedPiece, onPick }: GarmentModelProps) {
  const knit = useKnitTexture();

  return (
    <group>
      {garment.parts.map((part) => (
        <ExplodablePart key={part.key} offset={part.offset} isExploded={isExploded}>
          <GarmentPartMesh part={part} fabricHex={fabricHex} knit={knit} isSelected={part.pieceId === selectedPiece} onPick={onPick} />
        </ExplodablePart>
      ))}
    </group>
  );
}
