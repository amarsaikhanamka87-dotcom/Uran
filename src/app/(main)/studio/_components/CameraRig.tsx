import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { Vector3 } from "three";
import { VIEWER } from "@/lib/constants";
import type { CameraView } from "@/types/garment3d";
import { cameraPosition } from "../_features/cameraPosition";

type OrbitTarget = { target: Vector3; update: () => void };
type CameraRigProps = {
  view: CameraView;
  request: number;
  centerY: number;
  isExploded: boolean;
  controls: React.RefObject<OrbitTarget | null>;
};

const EXPLODED_ZOOM_OUT = 1.45;

/** Glides the camera to the requested view; stops as soon as it arrives so orbiting stays free. */
export default function CameraRig({ view, request, centerY, isExploded, controls }: CameraRigProps) {
  const camera = useThree((state) => state.camera);
  const goal = useRef<Vector3 | null>(null);
  const lookAt = useRef(new Vector3(0, centerY, 0));

  const zoom = useRef(1);

  useEffect(() => {
    lookAt.current = new Vector3(0, centerY, 0);
    const preset = new Vector3(...cameraPosition(view, centerY)).sub(lookAt.current);
    goal.current = preset.setLength(VIEWER.cameraDistance * zoom.current).add(lookAt.current);
  }, [view, request, centerY]);

  // Pull back while the pieces are spread out so they all stay in frame; keep the current viewing angle.
  useEffect(() => {
    zoom.current = isExploded ? EXPLODED_ZOOM_OUT : 1;
    const distance = VIEWER.cameraDistance * zoom.current;
    goal.current = camera.position.clone().sub(lookAt.current).setLength(distance).add(lookAt.current);
  }, [isExploded, camera]);

  useFrame((_, delta) => {
    const destination = goal.current;
    if (!destination) return;
    const step = 1 - Math.exp(-delta * 6);
    camera.position.lerp(destination, step);
    controls.current?.target.lerp(lookAt.current, step);
    controls.current?.update();
    if (camera.position.distanceTo(destination) < 0.003) goal.current = null;
  });

  return null;
}
