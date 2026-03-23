'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { Suspense } from 'react';
import Scene from './Scene';

export default function Canvas3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        {/* Iluminación de ambiente suave */}
        <ambientLight intensity={0.5} />

        {/* Luz puntual direccional */}
        <pointLight position={[10, 10, 10]} intensity={1.5} />

        {/* Escena principal */}
        <Scene />

        {/* Mapa de entorno (reflejo suave) */}
        <Environment preset="dawn" />

        {/* Controles interactivos */}
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={4}
          dampingFactor={0.05}
          enableDamping={true}
        />
      </Suspense>
    </Canvas>
  );
}