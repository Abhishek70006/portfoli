import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { Preload } from "@react-three/drei";

function FloatingGeometry() {
  const groupRef = useRef<THREE.Group>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const boxRef = useRef<THREE.Mesh>(null);
  const octahedronRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x += 0.0002;
      groupRef.current.rotation.y += 0.0003;
    }

    if (torusRef.current) {
      torusRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.5) * 0.5;
      torusRef.current.rotation.x += 0.002;
    }

    if (boxRef.current) {
      boxRef.current.position.x = Math.cos(state.clock.elapsedTime * 0.3) * 1.5;
      boxRef.current.rotation.y += 0.001;
    }

    if (octahedronRef.current) {
      octahedronRef.current.position.z =
        Math.sin(state.clock.elapsedTime * 0.4) * 1.2;
      octahedronRef.current.rotation.z += 0.0015;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main Torus - Premium gradient material */}
      <mesh ref={torusRef} position={[0, 0, 0]}>
        <torusGeometry args={[1, 0.4, 100, 100]} />
        <meshStandardMaterial
          color="#0ea5e9"
          emissive="#06b6d4"
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Floating Box */}
      <mesh ref={boxRef}>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#0ea5e9"
          emissiveIntensity={0.4}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Octahedron */}
      <mesh ref={octahedronRef}>
        <octahedronGeometry args={[0.8, 2]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={0.3}
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>

      {/* Particle Spheres */}
      {[...Array(12)].map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const radius = 3;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.sin(i * 0.5) * 2;

        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.15, 32, 32]} />
            <meshStandardMaterial
              color="#0ea5e9"
              emissive="#06b6d4"
              emissiveIntensity={0.6}
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>
        );
      })}

      {/* Ambient Lights */}
      <pointLight position={[5, 5, 5]} intensity={1} color="#0ea5e9" />
      <pointLight position={[-5, -5, -5]} intensity={0.8} color="#06b6d4" />
    </group>
  );
}

function CameraController() {
  const { camera } = useThree();

  useFrame(() => {
    const scrollY = window.scrollY;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrollProgress = maxScroll > 0 ? scrollY / maxScroll : 0;

    // Cinematic camera movement
    camera.position.y = 0.5 + scrollProgress * 2;
    camera.position.z = 5 - scrollProgress * 2;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 5], fov: 75 }}
      className="w-full h-full"
      dpr={[1, 1.5]}
    >
      <color attach="background" args={["#0f172a"]} />

      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />

      {/* Scene Content */}
      <Suspense fallback={null}>
        <FloatingGeometry />
        <CameraController />
      </Suspense>

      <Preload all />
    </Canvas>
  );
}
