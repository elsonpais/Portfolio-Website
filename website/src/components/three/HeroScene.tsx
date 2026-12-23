import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

const pointer = { x: 0, y: 0 };

function usePointer() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

function Core() {
  const group = useRef<THREE.Group>(null!);
  const shell = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.5, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.35, 0.05);
    shell.current.rotation.y += delta * 0.12;
    shell.current.rotation.z = Math.sin(t * 0.3) * 0.2;
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.8}>
        <mesh scale={1.35}>
          <icosahedronGeometry args={[1, 32]} />
          <MeshDistortMaterial
            color="#6d28d9"
            emissive="#3b0764"
            emissiveIntensity={0.35}
            roughness={0.15}
            metalness={0.4}
            distort={0.38}
            speed={1.8}
          />
        </mesh>
        <mesh ref={shell} scale={1.95}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#67e8f9" wireframe transparent opacity={0.18} />
        </mesh>
      </Float>
    </group>
  );
}

function Rings() {
  const a = useRef<THREE.Mesh>(null!);
  const b = useRef<THREE.Mesh>(null!);
  useFrame((_, delta) => {
    a.current.rotation.z += delta * 0.18;
    b.current.rotation.z -= delta * 0.12;
  });
  return (
    <>
      <mesh ref={a} rotation={[Math.PI / 2.4, 0.2, 0]} scale={2.55}>
        <torusGeometry args={[1, 0.006, 8, 160]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.45} />
      </mesh>
      <mesh ref={b} rotation={[Math.PI / 1.8, -0.4, 0]} scale={2.9}>
        <torusGeometry args={[1, 0.004, 8, 160]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.3} />
      </mesh>
    </>
  );
}

function Particles({ count = 220 }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.03;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#c4b5fd" sizeAttenuation transparent opacity={0.7} depthWrite={false} />
    </points>
  );
}

export default function HeroScene({ compact = false }: { compact?: boolean }) {
  usePointer();
  return (
    <Canvas
      camera={{ position: [0, 0, compact ? 7.4 : 7], fov: 45 }}
      dpr={compact ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: !compact, alpha: true, powerPreference: compact ? "low-power" : "high-performance" }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 4, 5]} intensity={2.2} color="#c4b5fd" />
      <pointLight position={[-4, -2, 3]} intensity={30} color="#06b6d4" />
      <pointLight position={[3, -3, -2]} intensity={20} color="#ec4899" />
      <Core />
      <Rings />
      <Particles count={compact ? 90 : 220} />
    </Canvas>
  );
}
