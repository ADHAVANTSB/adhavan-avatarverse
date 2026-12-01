import * as THREE from "three";
import gsap from "gsap";
import { characterConfig } from "../Character/config";

let characterTimelines: gsap.core.Timeline[] = [];
let screenFlicker: gsap.core.Timeline | undefined;
let careerTimeline: gsap.core.Timeline | undefined;

const screenMaterial = (mesh: THREE.Mesh | undefined) => {
  if (!mesh || Array.isArray(mesh.material)) return undefined;
  return mesh.material as THREE.MeshStandardMaterial;
};

export function clearCharacterScroll() {
  characterTimelines.forEach((timeline) => timeline.kill());
  characterTimelines = [];
  screenFlicker?.kill();
  screenFlicker = undefined;
}

export function setCharTimeline(
  character: THREE.Object3D<THREE.Object3DEventMap> | null,
  camera: THREE.PerspectiveCamera
) {
  clearCharacterScroll();

  const isDesktop = window.innerWidth > 1024;
  let screenLight: THREE.Mesh | undefined;
  let monitor: THREE.Mesh | undefined;

  character?.traverse((object) => {
    if (object.name === "Plane004") {
      object.children.forEach((child) => {
        const mesh = child as THREE.Mesh;
        if (!mesh.material || Array.isArray(mesh.material)) return;
        const material = mesh.material as THREE.MeshStandardMaterial;
        material.transparent = true;
        material.opacity = 0;
        if (material.name === "Material.018") {
          monitor = mesh;
          material.color.set("#FFFFFF");
        }
      });
    }
    if (object.name === characterConfig.boneNames.screenLight) {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh) return;
      const material = screenMaterial(mesh);
      if (!material) return;
      material.transparent = true;
      material.opacity = 0;
      material.emissive.set("#B0F5EA");
      screenFlicker = gsap
        .timeline({ repeat: -1, repeatRefresh: true })
        .to(material, {
          emissiveIntensity: () => gsap.utils.random(0, 8),
          duration: () => gsap.utils.random(0.15, 0.55),
          delay: () => gsap.utils.random(0.02, 0.12),
        });
      screenLight = mesh;
    }
  });

  if (!isDesktop) {
    const reveal = gsap.timeline({
      scrollTrigger: {
        trigger: ".what-box-in",
        start: "top 70%",
        end: "bottom top",
      },
    });
    reveal.to(".what-box-in", { display: "flex", duration: 0.1 }, 0);
    characterTimelines.push(reveal);
    return;
  }

  if (!character) {
    const fallback = gsap.timeline({
      scrollTrigger: {
        trigger: ".whatIDO",
        start: "top 65%",
        end: "bottom top",
        toggleActions: "play none none reverse",
      },
    });
    fallback.to(".what-box-in", { display: "flex", duration: 0.1 }, 0);
    characterTimelines.push(fallback);
    return;
  }

  const neckBone = character.getObjectByName(characterConfig.boneNames.neck);
  const monitorMaterial = screenMaterial(monitor);
  const screenLightMaterial = screenMaterial(screenLight);

  const landing = gsap.timeline({
    scrollTrigger: {
      trigger: ".landing-section",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  const about = gsap.timeline({
    scrollTrigger: {
      trigger: ".about-section",
      start: "center 55%",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  const whatIDo = gsap.timeline({
    scrollTrigger: {
      trigger: ".whatIDO",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  landing
    .fromTo(character.rotation, { y: 0 }, { y: 0.7, duration: 1 }, 0)
    .to(camera.position, { z: 22 }, 0)
    .fromTo(".character-model", { x: 0 }, { x: "-25%", duration: 1 }, 0)
    .to(".landing-container", { opacity: 0, duration: 0.4 }, 0)
    .to(".landing-container", { y: "40%", duration: 0.8 }, 0)
    .fromTo(".about-me", { y: "-50%" }, { y: "0%" }, 0);

  about
    .to(
      camera.position,
      { z: 75, y: 8.4, duration: 6, delay: 2, ease: "power3.inOut" },
      0
    )
    .to(".about-section", { y: "30%", duration: 6 }, 0)
    .to(".about-section", { opacity: 0, delay: 3, duration: 2 }, 0)
    .fromTo(
      ".character-model",
      { pointerEvents: "inherit" },
      { pointerEvents: "none", x: "-12%", delay: 2, duration: 5 },
      0
    )
    .to(character.rotation, { y: 0.92, x: 0.12, delay: 3, duration: 3 }, 0);

  if (neckBone) {
    about.to(neckBone.rotation, { x: 0.6, delay: 2, duration: 3 }, 0);
  }
  if (monitor && monitorMaterial) {
    about
      .to(monitorMaterial, { opacity: 1, duration: 0.8, delay: 3.2 }, 0)
      .fromTo(
        monitor.position,
        { y: -10, z: 2 },
        { y: 0, z: 0, delay: 1.5, duration: 3 },
        0
      );
  }
  if (screenLightMaterial) {
    about.to(
      screenLightMaterial,
      { opacity: 1, duration: 0.8, delay: 4.5 },
      0
    );
  }

  about
    .fromTo(
      ".what-box-in",
      { display: "none" },
      { display: "flex", duration: 0.1, delay: 6 },
      0
    )
    .fromTo(
      ".character-rim",
      { opacity: 1, scaleX: 1.4 },
      { opacity: 0, scale: 0, y: "-70%", duration: 5, delay: 2 },
      0.3
    );

  whatIDo
    .fromTo(
      ".character-model",
      { y: "0%" },
      { y: "-100%", duration: 4, ease: "none", delay: 1 },
      0
    )
    .fromTo(".whatIDO", { y: 0 }, { y: "15%", duration: 2 }, 0)
    .to(character.rotation, { x: -0.04, duration: 2, delay: 1 }, 0);

  characterTimelines.push(landing, about, whatIDo);
}

export function clearCareerScroll() {
  careerTimeline?.kill();
  careerTimeline = undefined;
}

export function setAllTimeline() {
  clearCareerScroll();

  careerTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".career-section",
      start: "top 30%",
      end: "100% center",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  careerTimeline
    .fromTo(
      ".career-timeline",
      { maxHeight: "10%" },
      { maxHeight: "100%", duration: 0.5 },
      0
    )
    .fromTo(
      ".career-timeline",
      { opacity: 0 },
      { opacity: 1, duration: 0.1 },
      0
    )
    .fromTo(
      ".career-info-box",
      { opacity: 0 },
      { opacity: 1, stagger: 0.1, duration: 0.5 },
      0
    )
    .fromTo(
      ".career-dot",
      { animationIterationCount: "infinite" },
      { animationIterationCount: "1", delay: 0.3, duration: 0.1 },
      0
    );

  if (window.innerWidth > 1024) {
    careerTimeline.fromTo(
      ".career-section",
      { y: 0 },
      { y: "20%", duration: 0.5, delay: 0.2 },
      0
    );
  }
}
