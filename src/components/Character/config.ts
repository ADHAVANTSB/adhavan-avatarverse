import {
  assetUrl,
  characterAsset,
  environmentAsset,
} from "../../content/assets";

export const characterConfig = {
  modelUrl: characterAsset,
  modelPassword: "MyCharacter12",
  environmentUrl: environmentAsset,
  dracoPath: assetUrl("draco/"),
  camera: {
    fov: 14.5,
    near: 0.1,
    far: 1000,
    position: [0, 13.1, 24.7] as const,
    zoom: 1.1,
  },
  colors: {
    shirt: "#8B4513",
    trousers: "#000000",
    rim: "#5eead4",
  },
  introDelayMs: 100,
  feetHeight: 3.36,
  boneNames: {
    head: "spine006",
    neck: "spine005",
    screenLight: "screenlight",
  },
} as const;
