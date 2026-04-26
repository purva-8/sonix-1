"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Float, Stars } from "@react-three/drei";
import { useRef } from "react";

function CoreSphere() {
  return (
    <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.6}>
      <Sphere args={[1, 128, 128]} scale={2.2}>
        <MeshDistortMaterial
          color="#071a20"
          distort={0.45}
          speed={2.5}
          roughness={0}
          metalness={0.9}
          emissive="#0d9488"
          emissiveIntensity={0.55}
        />
      </Sphere>
    </Float>
  );
}

function OrbitingSphere({ radius, speed, color, scale, offset }) {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + offset;
    meshRef.current.position.x = Math.cos(t) * radius;
    meshRef.current.position.z = Math.sin(t) * radius;
    meshRef.current.position.y = Math.sin(t * 0.6) * 0.8;
    meshRef.current.rotation.x = t * 0.5;
    meshRef.current.rotation.y = t * 0.3;
  });

  return (
    <Sphere ref={meshRef} args={[1, 32, 32]} scale={scale}>
      <MeshDistortMaterial
        color={color}
        distort={0.35}
        speed={3}
        roughness={0.1}
        metalness={0.6}
        emissive={color}
        emissiveIntensity={0.2}
      />
    </Sphere>
  );
}

export default function Scene3D() {
  return (
    <Canvas camera={{ position: [0, 0, 6.5], fov: 55 }}>
      <Stars radius={80} depth={60} count={4000} factor={3} fade speed={0.8} />

      <ambientLight intensity={0.15} />
      <pointLight position={[4, 4, 4]} color="#14b8a6" intensity={4} />
      <pointLight position={[-4, -3, -4]} color="#0ea5e9" intensity={3} />
      <pointLight position={[0, 5, 0]} color="#06b6d4" intensity={2} />

      <CoreSphere />

      <OrbitingSphere
        radius={3.8}
        speed={0.35}
        color="#14b8a6"
        scale={0.38}
        offset={0}
      />
      <OrbitingSphere
        radius={3.8}
        speed={0.35}
        color="#0ea5e9"
        scale={0.28}
        offset={Math.PI * 0.66}
      />
      <OrbitingSphere
        radius={3.8}
        speed={0.35}
        color="#22d3ee"
        scale={0.32}
        offset={Math.PI * 1.33}
      />
    </Canvas>
  );
}
