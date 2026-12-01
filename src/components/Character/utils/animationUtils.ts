import * as THREE from "three";
import { GLTF } from "three-stdlib";
import { eyebrowBoneNames, typingBoneNames } from "../../../data/boneData";

const isDev = import.meta.env.DEV;

const setAnimations = (gltf: GLTF) => {
  const character = gltf.scene;
  const mixer = new THREE.AnimationMixer(character);
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  let blinkTimer: ReturnType<typeof setTimeout> | undefined;

  const introClip = THREE.AnimationClip.findByName(
    gltf.animations,
    "introAnimation"
  );
  if (introClip) {
    const introAction = mixer.clipAction(introClip);
    introAction.setLoop(THREE.LoopOnce, 1);
    introAction.clampWhenFinished = true;
    introAction.play();
  }

  if (!reduceMotion) {
    ["key1", "key2", "key5", "key6"].forEach((name) => {
      const clip = THREE.AnimationClip.findByName(gltf.animations, name);
      if (!clip) {
        if (isDev) console.warn(`Animation "${name}" not found`);
        return;
      }
      const action = mixer.clipAction(clip);
      action.play();
      action.timeScale = 1.2;
    });

    const typingAction = createBoneAction(
      gltf,
      mixer,
      "typing",
      typingBoneNames
    );
    if (typingAction) {
      typingAction.enabled = true;
      typingAction.play();
      typingAction.timeScale = 1.2;
    }
  }

  function startIntro() {
    const clip = THREE.AnimationClip.findByName(
      gltf.animations,
      "introAnimation"
    );
    if (!clip) return;
    const action = mixer.clipAction(clip);
    action.clampWhenFinished = true;
    action.reset().play();
    if (reduceMotion) return;
    blinkTimer = setTimeout(() => {
      const blinkClip = THREE.AnimationClip.findByName(
        gltf.animations,
        "Blink"
      );
      if (blinkClip) mixer.clipAction(blinkClip).play().fadeIn(0.5);
    }, 2500);
  }

  function hover(_gltf: GLTF, hoverDiv: HTMLDivElement) {
    const eyebrowAction = createBoneAction(
      gltf,
      mixer,
      "browup",
      eyebrowBoneNames
    );
    let isHovering = false;
    if (eyebrowAction) {
      eyebrowAction.setLoop(THREE.LoopOnce, 1);
      eyebrowAction.clampWhenFinished = true;
      eyebrowAction.enabled = true;
    }
    const onHoverFace = () => {
      if (!eyebrowAction || isHovering) return;
      isHovering = true;
      eyebrowAction.reset();
      eyebrowAction.enabled = true;
      eyebrowAction.setEffectiveWeight(4);
      eyebrowAction.fadeIn(0.5).play();
    };
    const onLeaveFace = () => {
      if (!eyebrowAction || !isHovering) return;
      isHovering = false;
      eyebrowAction.fadeOut(0.6);
    };
    hoverDiv.addEventListener("mouseenter", onHoverFace);
    hoverDiv.addEventListener("mouseleave", onLeaveFace);
    return () => {
      hoverDiv.removeEventListener("mouseenter", onHoverFace);
      hoverDiv.removeEventListener("mouseleave", onLeaveFace);
    };
  }

  function dispose() {
    clearTimeout(blinkTimer);
    mixer.stopAllAction();
    mixer.uncacheRoot(character);
  }

  return { mixer, startIntro, hover, dispose };
};

const createBoneAction = (
  gltf: GLTF,
  mixer: THREE.AnimationMixer,
  clip: string,
  boneNames: string[]
): THREE.AnimationAction | null => {
  const animationClip = THREE.AnimationClip.findByName(gltf.animations, clip);
  if (!animationClip) {
    if (import.meta.env.DEV) {
      console.warn(`Animation "${clip}" not found in GLTF file.`);
    }
    return null;
  }
  return mixer.clipAction(filterAnimationTracks(animationClip, boneNames));
};

const filterAnimationTracks = (
  clip: THREE.AnimationClip,
  boneNames: string[]
): THREE.AnimationClip => {
  const filteredTracks = clip.tracks.filter((track) =>
    boneNames.some((boneName) => track.name.includes(boneName))
  );
  return new THREE.AnimationClip(
    `${clip.name}_filtered`,
    clip.duration,
    filteredTracks
  );
};

export default setAnimations;
