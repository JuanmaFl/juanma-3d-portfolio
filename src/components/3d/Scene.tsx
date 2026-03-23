'use client';

import { useRef } from 'react';
import { Mesh } from 'three';
import { useFrame } from '@react-three/fiber';

export default function Scene() {
  const sphereRef = useRef<Mesh>(null);

  // Animación suave de la esfera
  useFrame((state) => {
    if (sphereRef.current) {
      // Rotación constante
      sphereRef.current.rotation.x += 0.001;
      sphereRef.current.rotation.y += 0.002;

      // Efecto de "respiración" en escala
      const scale = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
      sphereRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <mesh ref={sphereRef} position={[0, 0, 0]}>
      {/* Geometría: Esfera */}
      <sphereGeometry args={[2, 64, 64]} />

      {/* Material: Físico de alta calidad */}
      <meshPhysicalMaterial
        color="#00d9ff"
        metalness={0.3}
        roughness={0.4}
        clearcoat={0.5}
        clearcoatRoughness={0.1}
        ior={1.5}
        envMapIntensity={1}
      />
    </mesh>
  );
}