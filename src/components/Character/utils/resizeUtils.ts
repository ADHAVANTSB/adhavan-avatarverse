import * as THREE from "three";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";

export default function handleResize(
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
  canvasDiv: React.RefObject<HTMLDivElement | null>,
  character: THREE.Object3D
) {
  if (!canvasDiv.current) return;
  const bounds = canvasDiv.current.getBoundingClientRect();
  renderer.setSize(bounds.width, bounds.height);
  camera.aspect = bounds.width / bounds.height;
  camera.updateProjectionMatrix();
  setCharTimeline(character, camera);
  setAllTimeline();
}
