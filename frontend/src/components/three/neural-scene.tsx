"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function NeuralParticles({ count = 140 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (!points.current) return;
    points.current.rotation.y = clock.getElapsedTime() * 0.04;
    points.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.2) * 0.08;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#00E5FF"
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function NetworkLines() {
  const group = useRef<THREE.Group>(null);
  const lines = useMemo(() => {
    const list: THREE.Line[] = [];
    for (let i = 0; i < 24; i++) {
      const a = new THREE.Vector3(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 6
      );
      const b = a
        .clone()
        .add(
          new THREE.Vector3(
            (Math.random() - 0.5) * 2.2,
            (Math.random() - 0.5) * 1.4,
            (Math.random() - 0.5) * 2
          )
        );
      const geometry = new THREE.BufferGeometry().setFromPoints([a, b]);
      const material = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? "#7B61FF" : "#00FFA3",
        transparent: true,
        opacity: 0.22,
      });
      list.push(new THREE.Line(geometry, material));
    }
    return list;
  }, []);

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = clock.getElapsedTime() * 0.03;
    }
  });

  return (
    <group ref={group}>
      {lines.map((line, i) => (
        <primitive key={i} object={line} />
      ))}
    </group>
  );
}

function CoreOrb() {
  const outer = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!outer.current) return;
    outer.current.rotation.y = clock.getElapsedTime() * 0.25;
    outer.current.rotation.z = clock.getElapsedTime() * 0.12;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={outer}>
        <sphereGeometry args={[1.05, 48, 48]} />
        <meshStandardMaterial
          color="#0b1638"
          emissive="#00E5FF"
          emissiveIntensity={0.35}
          wireframe
          transparent
          opacity={0.55}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial
          color="#7B61FF"
          emissive="#7B61FF"
          emissiveIntensity={0.5}
          transparent
          opacity={0.35}
        />
      </mesh>
    </Float>
  );
}

export function NeuralScene() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 opacity-80">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[4, 3, 5]} intensity={1.2} color="#00E5FF" />
        <pointLight position={[-4, -2, -3]} intensity={0.8} color="#7B61FF" />
        <CoreOrb />
        <NeuralParticles />
        <NetworkLines />
      </Canvas>
      <div className="absolute inset-0 bg-hero-radial" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#050816_75%)]" />
    </div>
  );
}
