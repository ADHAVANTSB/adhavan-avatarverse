import * as THREE from "three";
import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";
import { isLowPowerDevice } from "../lib/device";
import { stackIcons } from "../content/stack";
import { environmentAsset } from "../content/assets";

type SphereInstance = {
  scale: number;
  material: THREE.MeshPhysicalMaterial;
  position: [number, number, number];
};

interface SphereProps {
  scale: number;
  material: THREE.MeshPhysicalMaterial;
  position: [number, number, number];
  geometry: THREE.SphereGeometry;
  active: boolean;
  shadows: boolean;
}

function Sphere({
  scale,
  material,
  position,
  geometry,
  active,
  shadows,
}: SphereProps) {
  const body = useRef<RapierRigidBody>(null);
  const velocity = useRef(
    new THREE.Vector3(
      (Math.random() - 0.5) * 1.6,
      (Math.random() - 0.5) * 1.1,
      (Math.random() - 0.5) * 0.4
    )
  );
  const initialized = useRef(false);

  useFrame(() => {
    const rigidBody = body.current;
    if (!active || !rigidBody) return;

    if (!initialized.current) {
      rigidBody.setLinvel(
        { x: velocity.current.x, y: velocity.current.y, z: velocity.current.z },
        true
      );
      initialized.current = true;
    }

    const position = rigidBody.translation();
    const current = rigidBody.linvel();
    let { x, y, z } = current;
    let changed = false;

    if (position.x > 9.5 && x > 0) {
      x = -Math.abs(x) * 0.9;
      changed = true;
    } else if (position.x < -9.5 && x < 0) {
      x = Math.abs(x) * 0.9;
      changed = true;
    }
    if (position.y > 1.2 && y > 0) {
      y = -Math.abs(y) * 0.9;
      changed = true;
    } else if (position.y < -4.8 && y < 0) {
      y = Math.abs(y) * 0.9;
      changed = true;
    }
    if (position.z > 2 && z > 0) {
      z = -Math.abs(z) * 0.9;
      changed = true;
    } else if (position.z < -7 && z < 0) {
      z = Math.abs(z) * 0.9;
      changed = true;
    }

    if (changed) rigidBody.setLinvel({ x, y, z }, true);
  });

  return (
    <RigidBody
      linearDamping={0.05}
      angularDamping={0.2}
      friction={0.2}
      position={position}
      ref={body}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow={shadows}
        receiveShadow={shadows}
        scale={scale}
        geometry={geometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

function Pointer({ active }: { active: boolean }) {
  const body = useRef<RapierRigidBody>(null);
  const target = useRef(new THREE.Vector3());
  const next = useRef(new THREE.Vector3());

  useFrame(({ pointer, viewport }) => {
    if (!active) return;
    next.current.set(
      (pointer.x * viewport.width) / 2,
      (pointer.y * viewport.height) / 2,
      0
    );
    target.current.lerp(next.current, 0.2);
    body.current?.setNextKinematicTranslation(target.current);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={body}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStackCanvas = ({ active }: { active: boolean }) => {
  const lowPower = isLowPowerDevice();

  const resources = useMemo(() => {
    const loader = new THREE.TextureLoader();
    return {
      textures: stackIcons.map(({ src }) => {
        const texture = loader.load(src);
        texture.colorSpace = THREE.SRGBColorSpace;
        return texture;
      }),
      geometry: new THREE.SphereGeometry(1, 28, 28),
    };
  }, []);

  const materials = useMemo(
    () =>
      resources.textures.map(
        (texture) =>
          new THREE.MeshPhysicalMaterial({
            map: texture,
            emissive: "#ffffff",
            emissiveMap: texture,
            emissiveIntensity: 0.3,
            metalness: 0.5,
            roughness: 1,
            clearcoat: 0.1,
          })
      ),
    [resources]
  );

  const spheres = useMemo<SphereInstance[]>(() => {
    const spread = THREE.MathUtils.randFloatSpread;
    const scales = [0.7, 1, 0.8, 1, 1];
    return Array.from({ length: 30 }, (_, index) => ({
      scale: scales[Math.floor(Math.random() * scales.length)],
      material: materials[index % materials.length],
      position: [spread(18), spread(5) - 2.2, spread(6) - 3],
    }));
  }, [materials]);

  useEffect(
    () => () => {
      materials.forEach((material) => material.dispose());
      resources.textures.forEach((texture) => texture.dispose());
      resources.geometry.dispose();
    },
    [materials, resources]
  );

  return (
    <Canvas
      frameloop={active ? "always" : "demand"}
      shadows={false}
      dpr={lowPower ? [1, 1.1] : [1, 1.5]}
      gl={{
        alpha: true,
        stencil: false,
        depth: false,
        antialias: false,
        powerPreference: "high-performance",
      }}
      camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.5;
      }}
      className="tech-canvas"
    >
      <ambientLight intensity={1} />
      <spotLight
        position={[20, 20, 25]}
        penumbra={1}
        angle={0.2}
        color="white"
        castShadow={false}
        shadow-mapSize={[512, 512]}
      />
      <directionalLight position={[0, 5, -4]} intensity={2} />
      <Physics gravity={[0, 0, 0]} paused={!active}>
        <Pointer active={active} />
        {spheres.map((sphere, index) => (
          <Sphere
            key={index}
            scale={sphere.scale}
            material={sphere.material}
            position={sphere.position}
            geometry={resources.geometry}
            active={active}
            shadows={!lowPower}
          />
        ))}
      </Physics>
      <Suspense fallback={null}>
        <Environment
          files={environmentAsset}
          environmentIntensity={0.5}
          environmentRotation={[0, 4, 2]}
        />
      </Suspense>
      {!lowPower && (
        <EffectComposer enableNormalPass={false}>
          <N8AO color="#0f002c" aoRadius={2} intensity={1.15} />
        </EffectComposer>
      )}
    </Canvas>
  );
};

export default TechStackCanvas;
