'use client';

import { useRef } from 'react';
import { Mesh } from 'three';
import { useFrame } from '@react-three/fiber';

interface SceneProps {
  scrollY?: number;
}

export default function Scene({ scrollY = 0 }: SceneProps) {
  const sphereRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!sphereRef.current) return;

    // Rotación automática
    sphereRef.current.rotation.x += 0.001;
    sphereRef.current.rotation.y += 0.002;

    // Efecto respiración
    const breatheScale = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    sphereRef.current.scale.set(breatheScale, breatheScale, breatheScale);

    // Movimiento Y basado en scroll (MUCHO MÁS EVIDENTE)
    // Cada 100px de scroll = 1 unidad de movimiento en Y
    const scrollInfluence = scrollY / 100;
    sphereRef.current.position.y = scrollInfluence;
  });

  return (
    <mesh ref={sphereRef} position={[0, 0, 0]}>
      <sphereGeometry args={[2, 64, 64]} />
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