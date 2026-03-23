'use client';

import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-dark via-dark to-slate-900">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-6xl font-bold mb-4 text-accent">
          Juanma 3D Portfolio
        </h1>
        <p className="text-xl text-gray-300">
          Escena 3D inmersiva en construcción...
        </p>
      </motion.div>
    </main>
  );
}