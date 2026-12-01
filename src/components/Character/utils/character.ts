import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";
import { characterConfig } from "../config";

const recolor = (mesh: THREE.Mesh, color: string) => {
  if (Array.isArray(mesh.material)) return;
  const material = mesh.material.clone() as THREE.MeshStandardMaterial;
  material.color = new THREE.Color(color);
  mesh.material = material;
};

const createCharacterLoader = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath(characterConfig.dracoPath);
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = async () => {
    const encryptedBuffer = await decryptFile(
      characterConfig.modelUrl,
      characterConfig.modelPassword
    );
    const blobUrl = URL.createObjectURL(new Blob([encryptedBuffer]));

    try {
      return await new Promise<GLTF>((resolve, reject) => {
        loader.load(
          blobUrl,
          async (gltf) => {
            const character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            character.traverse((child) => {
              const mesh = child as THREE.Mesh;
              if (!mesh.isMesh) return;

              if (mesh.name === "BODY.SHIRT") {
                recolor(mesh, characterConfig.colors.shirt);
              } else if (mesh.name === "Pant") {
                recolor(mesh, characterConfig.colors.trousers);
              }

              mesh.castShadow = true;
              mesh.receiveShadow = true;
              mesh.frustumCulled = true;
            });

            setCharTimeline(character, camera);
            setAllTimeline();

            const rightFoot = character.getObjectByName("footR");
            const leftFoot = character.getObjectByName("footL");
            if (rightFoot) rightFoot.position.y = characterConfig.feetHeight;
            if (leftFoot) leftFoot.position.y = characterConfig.feetHeight;

            resolve(gltf);
          },
          undefined,
          (error) => {
            if (import.meta.env.DEV) {
              console.error("Character model failed to load", error);
            }
            reject(error);
          }
        );
      });
    } finally {
      URL.revokeObjectURL(blobUrl);
      dracoLoader.dispose();
    }
  };

  return { loadCharacter };
};

export default createCharacterLoader;
