'use client';

import Canvas3D from '@/components/3d/Canvas3D';

export default function Home() {
  return (
    <>
      {/* Canvas 3D fijo sin translateY */}
      <div className="fixed inset-0 w-full h-screen pointer-events-none z-0">
        <Canvas3D />
      </div>

      {/* Contenido scrolleable */}
      <main className="relative z-10 pointer-events-auto">
        {/* Hero Section */}
        <section className="w-full h-screen flex flex-col items-center justify-center">
          <div className="text-center">
            <h1 className="text-6xl font-bold mb-4 text-accent drop-shadow-lg">
              Juanma 3D Portfolio
            </h1>
            <p className="text-xl text-gray-300 drop-shadow-md mb-8">
              Visualización 3D inmersiva
            </p>
            <button className="px-8 py-3 bg-accent text-dark font-bold rounded-lg hover:bg-opacity-90">
              Explorar Proyectos
            </button>
          </div>
        </section>

        {/* Section 1 */}
        <section className="w-full h-screen flex items-center justify-center">
          <div className="max-w-2xl text-center bg-black bg-opacity-60 px-8 py-12 rounded-lg">
            <h2 className="text-4xl font-bold mb-4 text-accent">Habilidades Técnicas</h2>
            <p className="text-gray-300 text-lg">
              React Three Fiber • Next.js • TypeScript • Three.js
            </p>
          </div>
        </section>

        {/* Section 2 */}
        <section className="w-full h-screen flex items-center justify-center">
          <div className="max-w-2xl text-center bg-black bg-opacity-60 px-8 py-12 rounded-lg">
            <h2 className="text-4xl font-bold mb-4 text-accent">Experiencia 3D</h2>
            <p className="text-gray-300 text-lg">
              Creando experiencias web inmersivas con canvas 3D interactivo
            </p>
          </div>
        </section>

        {/* Section 3 */}
        <section className="w-full h-screen flex items-center justify-center">
          <div className="max-w-2xl text-center bg-black bg-opacity-60 px-8 py-12 rounded-lg">
            <h2 className="text-4xl font-bold mb-4 text-accent">Scroll para más</h2>
            <p className="text-gray-300 text-lg">
              La esfera reacciona a tu mouse y scroll. Intenta moverte.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}