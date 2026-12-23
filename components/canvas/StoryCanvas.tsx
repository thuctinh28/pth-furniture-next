"use client";

import { Suspense, useRef, useEffect, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  useGLTF,
  Environment,
  ContactShadows,
  Float,
  MeshTransmissionMaterial,
  OrbitControls,
  PerspectiveCamera,
} from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setupAmbientFloat } from "@/lib/three/animations";

gsap.registerPlugin(ScrollTrigger);

// ─── PTH Hero Canvas — scroll-driven 3D storytelling ─────────────────────────
// On load: furniture model floats in ambient float (Ma — breathing)
// On scroll: model assembles, rotates to show joinery, camera macro pushes in

function FurniturePiece({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const ref = useRef<THREE.Group>(null);
  const { camera } = useThree();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Ambient float — Ma principle
    const floatAnim = setupAmbientFloat(el, { amplitude: 0.04, period: 5 });

    // Scroll-driven rotation — reveals joinery (mối nối)
    const scrollAnim = gsap.to(el.rotation, {
      y: Math.PI * 2,
      ease: "none",
      scrollTrigger: {
        trigger: "#craft-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 2,
      },
    });

    // Camera macro push — extreme close-up on wood texture
    const camAnim = gsap.timeline({
      scrollTrigger: {
        trigger: "#joinery-section",
        start: "top center",
        end: "bottom top",
        scrub: 1.5,
      },
    })
      .to((camera as THREE.PerspectiveCamera), {
        fov: 18,
        duration: 1,
        ease: "power2.inOut",
        onUpdate: () => (camera as THREE.PerspectiveCamera).updateProjectionMatrix(),
      })
      .to(camera.position, { z: 1.2, y: 0.4, duration: 1, ease: "power2.inOut" }, 0)
      .to((camera as THREE.PerspectiveCamera), {
        fov: 45,
        duration: 1,
        ease: "power2.inOut",
        onUpdate: () => (camera as THREE.PerspectiveCamera).updateProjectionMatrix(),
      }, 1.5)
      .to(camera.position, { z: 3.5, y: 0, duration: 1, ease: "power2.inOut" }, 1.5);

    return () => {
      floatAnim.kill();
      scrollAnim.kill();
      camAnim.kill();
    };
  }, [camera]);

  // Apply PTH material — warm natural wood look
  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
  }, [scene]);

  return (
    <group ref={ref} position={[0, -0.5, 0]}>
      <primitive object={scene} />
    </group>
  );
}

// ─── Latticework grid plane (lưới gỗ floor) ───────────────────────────────────
function LatticePlane() {
  const lines = Array.from({ length: 20 }, (_, i) => i - 10);
  return (
    <group rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]}>
      {lines.map((i) => (
        <group key={i}>
          <mesh position={[i * 0.4, 0, 0]}>
            <planeGeometry args={[0.005, 8]} />
            <meshBasicMaterial color="#E9E6E3" opacity={0.15} transparent />
          </mesh>
          <mesh position={[0, i * 0.4, 0]}>
            <planeGeometry args={[8, 0.005]} />
            <meshBasicMaterial color="#E9E6E3" opacity={0.15} transparent />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// ─── Particle dust — wood shavings ambience ───────────────────────────────────
function WoodDust() {
  const count = 120;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (!meshRef.current) return;
    for (let i = 0; i < count; i++) {
      dummy.position.set(
        (Math.random() - 0.5) * 6,
        Math.random() * 3,
        (Math.random() - 0.5) * 4
      );
      dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      dummy.scale.setScalar(Math.random() * 0.008 + 0.002);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [dummy]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    for (let i = 0; i < count; i++) {
      meshRef.current.getMatrixAt(i, dummy.matrix);
      dummy.position.setFromMatrixPosition(dummy.matrix);
      dummy.position.y -= delta * 0.02;
      if (dummy.position.y < -0.5) dummy.position.y = 3;
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color="#C9A96E" opacity={0.25} transparent />
    </instancedMesh>
  );
}

// ─── Fallback placeholder — used while GLTF model loads ──────────────────────
function FurniturePlaceholder() {
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
      <group position={[0, -0.3, 0]}>
        {/* Sofa body */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[2.4, 0.45, 0.9]} />
          <meshStandardMaterial color="#C8A882" roughness={0.8} metalness={0.05} />
        </mesh>
        {/* Seat cushion */}
        <mesh position={[0, 0.28, 0]} castShadow>
          <boxGeometry args={[2.2, 0.18, 0.75]} />
          <meshStandardMaterial color="#E9E0D0" roughness={0.9} />
        </mesh>
        {/* Back rest */}
        <mesh position={[0, 0.55, -0.38]} castShadow>
          <boxGeometry args={[2.4, 0.65, 0.15]} />
          <meshStandardMaterial color="#C8A882" roughness={0.8} metalness={0.05} />
        </mesh>
        {/* Arms */}
        {[-1.15, 1.15].map((x, i) => (
          <mesh key={i} position={[x, 0.35, 0]} castShadow>
            <boxGeometry args={[0.12, 0.6, 0.9]} />
            <meshStandardMaterial color="#A07840" roughness={0.7} />
          </mesh>
        ))}
        {/* Legs */}
        {[[-1, -0.38], [1, -0.38], [-1, 0.38], [1, 0.38]].map(([x, z], i) => (
          <mesh key={i} position={[x, -0.28, z]} castShadow>
            <cylinderGeometry args={[0.04, 0.04, 0.28, 8]} />
            <meshStandardMaterial color="#4A2E1A" roughness={0.6} metalness={0.1} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

// ─── Main exported canvas ─────────────────────────────────────────────────────
interface StoryCanvasProps {
  modelUrl?: string;
  className?: string;
  interactive?: boolean;
}

export function StoryCanvas({ modelUrl, className = "", interactive = false }: StoryCanvasProps) {
  return (
    <div className={`relative w-full h-full ${className}`} aria-hidden="true">
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0.5, 3.5], fov: 45, near: 0.1, far: 100 }}
      >
        <PerspectiveCamera makeDefault position={[0, 0.5, 3.5]} fov={45} />

        {/* Lighting — warm studio setup evoking workshop ambience */}
        <ambientLight intensity={0.4} color="#FFF8F0" />
        <directionalLight
          position={[4, 6, 3]}
          intensity={1.8}
          color="#FFF5E6"
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0001}
        />
        <directionalLight position={[-3, 2, -2]} intensity={0.4} color="#E8F0EE" />
        <pointLight position={[0, 4, 0]} intensity={0.3} color="#C9A96E" distance={8} />

        {/* Environment */}
        <Environment preset="studio" />

        {/* Scene */}
        <Suspense fallback={<FurniturePlaceholder />}>
          {modelUrl ? (
            <FurniturePiece url={modelUrl} />
          ) : (
            <FurniturePlaceholder />
          )}
        </Suspense>

        <LatticePlane />
        <WoodDust />

        <ContactShadows
          position={[0, -1.2, 0]}
          opacity={0.35}
          scale={8}
          blur={2.5}
          color="#1A1A1A"
        />

        {/* Post-processing */}
        <EffectComposer>
          <Bloom luminanceThreshold={0.9} luminanceSmoothing={0.9} intensity={0.3} />
          <Vignette eskil={false} offset={0.15} darkness={0.7} />
        </EffectComposer>

        {/* Optional orbit controls for configurator mode */}
        {interactive && (
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={1.5}
            maxDistance={6}
            maxPolarAngle={Math.PI / 2}
            autoRotate={false}
          />
        )}
      </Canvas>
    </div>
  );
}
