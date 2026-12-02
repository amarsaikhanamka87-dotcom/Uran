import type { TorsoProfile } from "@/types/garment3d";
import type { BufferGeometry } from "three";

type MannequinModelProps = { profile: TorsoProfile; torso: BufferGeometry };

const LINEN = "#d8d3c8";
const WOOD = "#6e4b30";
const METAL = "#2b2b2b";

/** Dress form: body torso, neck with a wooden cap, pole and round base. */
export default function MannequinModel({ profile, torso }: MannequinModelProps) {
  const bottomY = profile.hemY;

  return (
    <group>
      <mesh geometry={torso} castShadow receiveShadow>
        <meshStandardMaterial color={LINEN} roughness={0.95} />
      </mesh>
      <mesh position={[0, bottomY, 0]} scale={[profile.hem.a, 1, profile.hem.b]}>
        <cylinderGeometry args={[1, 1, 0.012, 48]} />
        <meshStandardMaterial color={WOOD} roughness={0.6} />
      </mesh>
      <mesh position={[0, profile.neckY + 0.045, 0]} castShadow>
        <cylinderGeometry args={[profile.neck.a * 0.9, profile.neck.a, 0.09, 40]} />
        <meshStandardMaterial color={LINEN} roughness={0.95} />
      </mesh>
      <mesh position={[0, profile.neckY + 0.1, 0]} castShadow>
        <cylinderGeometry args={[profile.neck.a * 0.62, profile.neck.a * 0.92, 0.025, 40]} />
        <meshStandardMaterial color={WOOD} roughness={0.5} />
      </mesh>
      <mesh position={[0, bottomY / 2, 0]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, bottomY, 16]} />
        <meshStandardMaterial color={METAL} metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.016, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.17, 0.18, 0.032, 64]} />
        <meshStandardMaterial color={WOOD} roughness={0.55} />
      </mesh>
    </group>
  );
}
