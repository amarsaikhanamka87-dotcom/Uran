import { MANNEQUIN } from "@/lib/constants";
import { useLinenTexture } from "../_features/useLinenTexture";
import type { useArmGeometry } from "../_features/useArmGeometry";

type MannequinArmProps = { arm: ReturnType<typeof useArmGeometry>[number] };

/** One grey fabric dress-form arm: upper arm, rounded elbow, forearm and a wooden cap at the wrist. */
export default function MannequinArm({ arm }: MannequinArmProps) {
  // Lathe UVs run once round the arm and once along it: about 2.5 cm weave tiles.
  const weave = useLinenTexture(10, 12);
  const linen = <meshStandardMaterial color={MANNEQUIN.arm} roughness={0.95} map={weave ?? undefined} bumpMap={weave ?? undefined} bumpScale={0.35} />;

  return (
    <group>
      <mesh geometry={arm.upper.geometry} position={arm.upper.position} quaternion={arm.upper.quaternion} castShadow receiveShadow>
        {linen}
      </mesh>
      <mesh position={arm.elbow} castShadow>
        <sphereGeometry args={[arm.radius * 0.73, 24, 16]} />
        {linen}
      </mesh>
      <group position={arm.forearm.position} quaternion={arm.forearm.quaternion}>
        <mesh geometry={arm.forearm.geometry} castShadow receiveShadow>
          {linen}
        </mesh>
        <mesh position={[0, arm.forearmLength + 0.004, 0]} castShadow>
          <cylinderGeometry args={[arm.radius * 0.46, arm.radius * 0.5, 0.01, 32]} />
          <meshStandardMaterial color={MANNEQUIN.wood} roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}
