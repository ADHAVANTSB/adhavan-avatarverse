import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import * as THREE from "three";
import createCharacterLoader from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingProvider";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../Loading";
import { characterConfig } from "./config";
import { assetUrl } from "../../content/assets";
import {
  hasWebGLSupport,
  isLowPowerDevice,
  prefersReducedMotion,
} from "../../lib/device";
import {
  clearCareerScroll,
  clearCharacterScroll,
} from "../utils/GsapScroll";

const disposeMaterial = (material: THREE.Material) => {
  Object.values(material).forEach((value) => {
    if (value instanceof THREE.Texture) value.dispose();
  });
  material.dispose();
};

const disposeScene = (scene: THREE.Scene) => {
  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    object.geometry?.dispose();
    if (Array.isArray(object.material)) {
      object.material.forEach(disposeMaterial);
    } else if (object.material) {
      disposeMaterial(object.material);
    }
  });
};

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const [scene] = useState(() => new THREE.Scene());
  const { setLoading } = useLoading();
  const [sceneError, setSceneError] = useState(false);
  const [characterReady, setCharacterReady] = useState(false);
  const [posterDismissed, setPosterDismissed] = useState(false);
  const [portalRoot] = useState<HTMLElement | null>(() =>
    typeof document === "undefined" ? null : document.body
  );

  useEffect(() => {
    if (!sceneError) return;
    const dismissOnScroll = () => {
      if (window.scrollY > 24) setPosterDismissed(true);
    };
    window.addEventListener("scroll", dismissOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", dismissOnScroll);
  }, [sceneError]);

  useEffect(() => {
    const containerEl = canvasDiv.current;
    if (!containerEl) return;

    const lowPower = isLowPowerDevice();
    const reduceMotion = prefersReducedMotion();
    const rect = containerEl.getBoundingClientRect();
    const progress = setProgress((value) => setLoading(value));

    if (!hasWebGLSupport()) {
      setSceneError(true);
      void progress.loaded();
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !lowPower,
        powerPreference: "high-performance",
      });
    } catch {
      setSceneError(true);
      void progress.loaded();
      return;
    }

    renderer.setSize(rect.width, rect.height);
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, lowPower ? 1.1 : 1.5)
    );
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    containerEl.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(
      characterConfig.camera.fov,
      rect.width / rect.height,
      characterConfig.camera.near,
      characterConfig.camera.far
    );
    camera.position.set(...characterConfig.camera.position);
    camera.zoom = characterConfig.camera.zoom;
    camera.updateProjectionMatrix();

    let headBone: THREE.Object3D | null = null;
    let screenLight: THREE.Object3D | null = null;
    let mixer: THREE.AnimationMixer | undefined;
    let disposeAnimations: (() => void) | undefined;
    let characterObject: THREE.Object3D | null = null;
    let disposed = false;
    let introTimer: ReturnType<typeof setTimeout> | undefined;
    let readyTimer: ReturnType<typeof setTimeout> | undefined;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    let touchResetCleanup: (() => void) | undefined;
    let removeHoverListeners: (() => void) | undefined;
    let isVisible = true;
    let isPageVisible = document.visibilityState === "visible";

    const clock = new THREE.Clock();
    const light = setLighting(scene);
    const { loadCharacter } = createCharacterLoader(renderer, scene, camera);

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const bounds = containerEl.getBoundingClientRect();
        renderer.setSize(bounds.width, bounds.height);
        camera.aspect = bounds.width / bounds.height;
        camera.updateProjectionMatrix();
        if (characterObject) {
          handleResize(renderer, camera, canvasDiv, characterObject);
        }
      }, 120);
    };

    const onVisibilityChange = () => {
      isPageVisible = document.visibilityState === "visible";
      clock.getDelta();
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      if (!disposed) setSceneError(true);
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        clock.getDelta();
      },
      { threshold: 0 }
    );
    visibilityObserver.observe(containerEl);

    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    loadCharacter()
      .then((gltf) => {
        if (disposed) return;
        const animations = setAnimations(gltf);
        if (hoverDivRef.current && !reduceMotion) {
          removeHoverListeners = animations.hover(gltf, hoverDivRef.current);
        }
        mixer = animations.mixer;
        disposeAnimations = animations.dispose;
        characterObject = gltf.scene;
        scene.add(characterObject);
        headBone =
          characterObject.getObjectByName(characterConfig.boneNames.head) ?? null;
        screenLight =
          characterObject.getObjectByName(
            characterConfig.boneNames.screenLight
          ) ?? null;

        progress.loaded().then(() => {
          if (disposed) return;
          introTimer = setTimeout(() => {
            if (disposed) return;
            light.turnOnLights();
            animations.startIntro();
            readyTimer = setTimeout(() => {
              if (!disposed) setCharacterReady(true);
            }, 1150);
          }, characterConfig.introDelayMs);
        });
      })
      .catch((error) => {
        if (import.meta.env.DEV) {
          console.error("Character failed to load", error);
        }
        if (!disposed) {
          setSceneError(true);
          void progress.loaded();
        }
      });

    let mouse = { x: 0, y: 0 };
    let interpolation = { x: 0.1, y: 0.2 };

    const onMouseMove = (event: MouseEvent) => {
      handleMouseMove(event, (x, y) => {
        mouse = { x, y };
      });
    };
    const onTouchMove = (event: TouchEvent) => {
      handleTouchMove(event, (x, y) => {
        mouse = { x, y };
      });
    };
    const onTouchEnd = () => {
      touchResetCleanup?.();
      touchResetCleanup = handleTouchEnd(
        (x, y, interpolationX, interpolationY) => {
          mouse = { x, y };
          interpolation = { x: interpolationX, y: interpolationY };
        }
      );
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    const landingDiv = document.getElementById("landingDiv");
    landingDiv?.addEventListener("touchmove", onTouchMove, { passive: true });
    landingDiv?.addEventListener("touchend", onTouchEnd);

    let frame = 0;
    let lastFrame = 0;
    const minFrameTime = lowPower ? 1000 / 30 : 0;
    const animate = (time: number) => {
      if (disposed) return;
      frame = requestAnimationFrame(animate);
      if (!isVisible || !isPageVisible) return;
      if (minFrameTime && time - lastFrame < minFrameTime) return;
      lastFrame = time;

      if (headBone) {
        handleHeadRotation(
          headBone,
          mouse.x,
          mouse.y,
          interpolation.x,
          interpolation.y,
          THREE.MathUtils.lerp
        );
        light.setPointLight(screenLight);
      }
      if (mixer) mixer.update(Math.min(clock.getDelta(), 0.1));
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      clearTimeout(introTimer);
      clearTimeout(readyTimer);
      clearTimeout(resizeTimer);
      touchResetCleanup?.();
      removeHoverListeners?.();
      progress.clear();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.removeEventListener("mousemove", onMouseMove);
      landingDiv?.removeEventListener("touchmove", onTouchMove);
      landingDiv?.removeEventListener("touchend", onTouchEnd);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      visibilityObserver.disconnect();
      disposeAnimations?.();
      mixer?.stopAllAction();
      clearCharacterScroll();
      clearCareerScroll();
      disposeScene(scene);
      light.dispose();
      scene.clear();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [scene, setLoading]);

  return (
    <>
      {portalRoot &&
        createPortal(
          <div
            className={`character-poster ${
              (characterReady && !sceneError) || posterDismissed
                ? "character-poster--hidden"
                : ""
            }`}
            aria-hidden="true"
          >
            <picture>
              <source
                media="(max-width: 1024px)"
                srcSet={assetUrl(
                  "images/character/character-mobile.webp"
                )}
              />
              <img
                src={assetUrl("images/character/character-desktop.webp")}
                alt=""
                width={1440}
                height={900}
                fetchPriority="high"
                decoding="async"
                draggable={false}
              />
            </picture>
          </div>,
          portalRoot
        )}
      <div className="character-container">
        <div className="character-model" ref={canvasDiv}>
          <div className="character-rim"></div>
          <div className="character-hover" ref={hoverDivRef}></div>
          {sceneError && (
            <p className="sr-only" role="status">
              Interactive 3D unavailable. Showing a still preview.
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default Scene;
