'use client';

import { motion } from 'framer-motion';
import Canvas3D from '@/components/3d/Canvas3D';

export default function Home() {
  return (
    <main className="w-full h-screen flex flex-col items-center justify-center bg-gradient-to-br from-dark via-dark to-slate-900 relative overflow-hidden">
      {/* Canvas 3D de fondo */}
      <div className="absolute inset-0 w-full h-full">
        <Canvas3D />
      </div>

      {/* Overlay de contenido */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center pointer-events-auto"
        >
          <h1 className="text-6xl font-bold mb-4 text-accent drop-shadow-lg">
            Juanma 3D Portfolio
          </h1>
          <p className="text-xl text-gray-300 drop-shadow-md">
            Visualización 3D inmersiva
          </p>
        </motion.div>
      </div>
    </main>
  );
}