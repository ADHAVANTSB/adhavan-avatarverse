import * as THREE from "three";
import { RGBELoader } from "three-stdlib";
import { gsap } from "gsap";
import { characterConfig } from "../config";

const setLighting = (scene: THREE.Scene) => {
  const directionalLight = new THREE.DirectionalLight(0x5eead4, 0);
  directionalLight.position.set(-0.47, -0.32, -1);
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.set(1024, 1024);
  directionalLight.shadow.camera.near = 0.5;
  directionalLight.shadow.camera.far = 50;
  scene.add(directionalLight);

  const pointLight = new THREE.PointLight(0x22d3ee, 0, 100, 3);
  pointLight.position.set(3, 12, 4);
  pointLight.castShadow = true;
  scene.add(pointLight);

  let environment: THREE.Texture | null = null;
  new RGBELoader()
    .setPath("/models/")
    .load(characterConfig.environmentUrl.replace("/models/", ""), (texture) => {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
      scene.environmentIntensity = 0;
      scene.environmentRotation.set(5.76, 85.85, 1);
      environment = texture;
    });

  function setPointLight(screenLight: THREE.Object3D | null) {
    const material = (screenLight as THREE.Mesh | null)?.material as
      | THREE.MeshStandardMaterial
      | undefined;
    if (!material) return;
    pointLight.intensity =
      material.opacity > 0.9 ? material.emissiveIntensity * 20 : 0;
  }

  const duration = 1.1;
  const ease = "power2.inOut";
  function turnOnLights() {
    gsap.to(scene, { environmentIntensity: 0.64, duration, ease });
    gsap.to(directionalLight, { intensity: 1, duration, ease });
    gsap.to(".character-rim", {
      y: "55%",
      opacity: 1,
      delay: 0.1,
      duration,
    });
  }

  function dispose() {
    gsap.killTweensOf([scene, directionalLight, ".character-rim"]);
    directionalLight.shadow.map?.dispose();
    pointLight.shadow.map?.dispose();
    scene.remove(directionalLight, pointLight);
    scene.environment = null;
    environment?.dispose();
  }

  return { setPointLight, turnOnLights, dispose };
};

export default setLighting;
