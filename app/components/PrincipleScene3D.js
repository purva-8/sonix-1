"use client";

import { Canvas } from "@react-three/fiber";
import { Float, Stars, MeshDistortMaterial } from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function WireIcosahedron() {
  const meshRef = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    meshRef.current.rotation.x = t * 0.18;
    meshRef.current.rotation.y = t * 0.24;
  });
  return (
    <group ref={meshRef}>
      {/* Solid inner */}
      <mesh>
        <icosahedronGeometry args={[1.4, 1]} />
        <MeshDistortMaterial
          color="#071820"
          distort={0.18}
          speed={2}
          roughness={0.05}
          metalness={0.95}
          emissive="#0d9488"
          emissiveIntensity={0.35}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* Wireframe outline */}
      <mesh>
        <icosahedronGeometry args={[1.45, 1]} />
        <meshBasicMaterial color="#14b8a6" wireframe transparent opacity={0.15} />
      </mesh>
    </group>
  );
}

export default function PrincipleScene3D() {
  return (
    <Canvas camera={{ position: [0, 0, 4.5], fov: 52 }}>
      <Stars radius={50} depth={25} count={1500} factor={2} fade speed={0.6} />
      <ambientLight intensity={0.05} />
      <pointLight position={[3, 3, 3]}  color="#14b8a6" intensity={5} />
      <pointLight position={[-2, -2, 2]} color="#0ea5e9" intensity={3} />
      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.6}>
        <WireIcosahedron />
      </Float>
    </Canvas>
  );
}
