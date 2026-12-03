import { Line } from "@react-three/drei";
import type { BufferGeometry, Vector3 } from "three";
import { MANNEQUIN } from "@/lib/constants";
import type { TorsoProfile } from "@/types/garment3d";
import type { useArmGeometry } from "../_features/useArmGeometry";
import { useLinenTexture } from "../_features/useLinenTexture";
import MannequinArm from "./MannequinArm";
import MannequinStand from "./MannequinStand";

type MannequinModelProps = { profile: TorsoProfile; torso: BufferGeometry; tapes: Vector3[][]; arms: ReturnType<typeof useArmGeometry> };

/** Dress form: sculpted linen torso with style tapes, fabric arms, neck with a wooden cap and finial, wooden base plate, tripod stand. */
export default function MannequinModel({ profile, torso, tapes, arms }: MannequinModelProps) {
  // Torso UVs run once round the body and once up it: about 5 cm weave tiles.
  const linenMap = useLinenTexture(18, 15);
  const bottomY = profile.hemY;
  const capY = profile.neckY + 0.1;
  const linen = <meshStandardMaterial color={MANNEQUIN.linen} roughness={0.95} map={linenMap ?? undefined} bumpMap={linenMap ?? undefined} bumpScale={0.4} />;
  const wood = <meshStandardMaterial color={MANNEQUIN.wood} roughness={0.5} />;

  return (
    <group>
      <mesh geometry={torso} castShadow receiveShadow>
        {linen}
      </mesh>
      {tapes.map((points, index) => (
        <Line key={index} points={points} color={MANNEQUIN.tape} lineWidth={1.3} />
      ))}
      {arms.map((arm) => (
        <MannequinArm key={arm.side} arm={arm} />
      ))}
      <mesh position={[0, bottomY, 0]} scale={[profile.hem.a, 1, profile.hem.b]}>
        <cylinderGeometry args={[1, 1, 0.012, 48]} />
        {wood}
      </mesh>
      <mesh position={[0, profile.neckY + 0.045, 0]} castShadow>
        <cylinderGeometry args={[profile.neck.a * 0.9, profile.neck.a, 0.09, 40]} />
        {linen}
      </mesh>
      <mesh position={[0, capY, 0]} castShadow>
        <cylinderGeometry args={[profile.neck.a * 0.62, profile.neck.a * 0.92, 0.025, 40]} />
        {wood}
      </mesh>
      <mesh position={[0, capY + 0.022, 0]} castShadow>
        <cylinderGeometry args={[0.006, 0.012, 0.022, 16]} />
        {wood}
      </mesh>
      <mesh position={[0, capY + 0.04, 0]} castShadow>
        <sphereGeometry args={[0.014, 20, 14]} />
        {wood}
      </mesh>
      <MannequinStand topY={bottomY - 0.006} />
    </group>
  );
}
