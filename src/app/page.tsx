'use client';

import Canvas3D from '@/components/3d/Canvas3D';
import SkillCard from '@/components/SkillCard';
import ProjectCard from '@/components/ProjectCard';

export default function Home() {
  return (
    <>
      <div className="fixed inset-0 w-full h-screen pointer-events-none z-0">
        <Canvas3D />
      </div>

      <main className="relative z-10 pointer-events-auto">
        <section className="w-full h-screen flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-3xl">
            <h1 className="text-7xl font-bold mb-6 text-accent drop-shadow-lg">
              Juan Manuel Florez
            </h1>
            <h2 className="text-3xl text-gray-300 mb-4 drop-shadow-md">
              Systems Engineer | Full-Stack Developer | AI Enthusiast
            </h2>
            <p className="text-xl text-gray-400 mb-8 drop-shadow-md">
              7mo Semestre • EAFIT Medellín • Especializado en IA, Web3D y Sistemas Operativos
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a href="mailto:jmflorezrobledo@gmail.com" className="px-8 py-3 bg-accent text-dark font-bold rounded-lg hover:bg-opacity-90 transition">
                Contáctame
              </a>
              <a href="https://github.com/JuanmaFl" target="_blank" rel="noopener noreferrer" className="px-8 py-3 border-2 border-accent text-accent font-bold rounded-lg hover:bg-accent hover:text-dark transition">
                GitHub
              </a>
            </div>
          </div>
        </section>

        <section className="w-full min-h-screen py-20 px-4 flex items-center">
          <div className="max-w-4xl mx-auto w-full">
            <div className="bg-black bg-opacity-50 backdrop-blur-sm rounded-lg p-12 border border-opacity-20 border-accent">
              <h2 className="text-5xl font-bold text-accent mb-8">Sobre Mí</h2>
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                <p>
                  Soy estudiante de Ingeniería de Sistemas en la Universidad EAFIT, apasionado por resolver problemas complejos y crear soluciones innovadoras. Con experiencia en desarrollo full-stack, inteligencia artificial y sistemas operativos.
                </p>
                <p>
                  Actualmente enfocado en proyectos de visión por computadora, arquitectura 3D interactiva y cloud computing. He trabajado en diversos sectores como desarrollador freelance, assistant logístico y técnico de soporte.
                </p>
                <p>
                  Hablo fluidamente inglés, portugués y español. Tuve una experiencia de intercambio académico en Nueva Zelanda (EAFIT), lo que enriqueció mi perspectiva global y capacidad de colaboración internacional.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-12">
                <div className="text-center">
                  <p className="text-4xl font-bold text-accent">15+</p>
                  <p className="text-gray-400">Proyectos Completados</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-accent">3</p>
                  <p className="text-gray-400">Años de Experiencia</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-accent">5</p>
                  <p className="text-gray-400">Lenguajes Dominados</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full min-h-screen py-20 px-4 flex items-center">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="text-5xl font-bold text-accent mb-12 text-center">Habilidades Técnicas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <SkillCard
                category="Lenguajes"
                skills={['C++', 'Python', 'Java', 'JavaScript', 'Haskell']}
              />
              <SkillCard
                category="Frontend & Mobile"
                skills={['React', 'Flutter', 'Tailwind CSS', 'HTML/CSS']}
              />
              <SkillCard
                category="Backend"
                skills={['Django', 'Node.js', 'Express', 'REST APIs']}
              />
              <SkillCard
                category="Bases de Datos"
                skills={['PostgreSQL', 'MongoDB', 'MySQL', 'SQL']}
              />
              <SkillCard
                category="IA & Machine Learning"
                skills={['PyTorch', 'YOLO', 'OpenCV', 'Pandas', 'Scikit-learn']}
              />
              <SkillCard
                category="Cloud & DevOps"
                skills={['AWS', 'Docker', 'Linux', 'Git', 'GitHub']}
              />
            </div>
          </div>
        </section>

        <section className="w-full min-h-screen py-20 px-4 flex items-center">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="text-5xl font-bold text-accent mb-12 text-center">Proyectos Destacados</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ProjectCard
                title="Travel Recommendations AI"
                description="Aplicación web que utiliza IA para generar recomendaciones personalizadas de viajes. Implementa modelos de ML para análisis de preferencias y generación de rutas optimizadas usando la API de OpenAI."
                technologies={['Django', 'React', 'PostgreSQL', 'OpenAI API', 'ML']}
                link="https://github.com/JuanmaFl"
              />
              <ProjectCard
                title="Custom Operating System"
                description="Sistema operativo completamente funcional desarrollado desde cero en C++. Incluye gestión de memoria, planificación de procesos, sistema de archivos e interfaz de comandos con 40+ comandos."
                technologies={['C++', 'Assembly', 'Linux', 'Memory Management']}
                link="https://github.com/JuanmaFl/Sistema_Operativo_con_C"
              />
              <ProjectCard
                title="AI Recipe Generator with YOLO"
                description="Agente inteligente entrenado con YOLO para reconocimiento de ingredientes mediante visión por computadora. Genera recetas personalizadas basadas en preferencias del usuario usando aprendizaje por refuerzo."
                technologies={['Python', 'PyTorch', 'YOLO', 'OpenCV', 'RL']}
                link="https://github.com/JuanmaFl/Yolo-model-Food-detector"
              />
              <ProjectCard
                title="Peering Latam"
                description="Plataforma de optimización de conectividad de red con Django. Implementa internacionalización (i18n) en español, inglés y portugués, integración de IA y análisis de ASN en tiempo real."
                technologies={['Django', 'React', 'AWS', 'PostgreSQL', 'i18n']}
                link="https://peering-latam.com"
              />
            </div>
          </div>
        </section>

        <section className="w-full min-h-screen py-20 px-4 flex items-center">
          <div className="max-w-3xl mx-auto w-full text-center">
            <h2 className="text-5xl font-bold text-accent mb-8">Contacto</h2>
            <p className="text-xl text-gray-300 mb-12">
              Interesado en colaborar? Ponte en contacto conmigo:
            </p>
            <div className="space-y-6">
              <div>
                <p className="text-gray-400 mb-2">Email</p>
                <a href="mailto:jmflorezrobledo@gmail.com" className="text-2xl font-bold text-accent hover:text-white transition">
                  jmflorezrobledo@gmail.com
                </a>
              </div>
              <div>
                <p className="text-gray-400 mb-2">Teléfono</p>
                <a href="tel:+573115729607" className="text-2xl font-bold text-accent hover:text-white transition">
                  +57 311 5729607
                </a>
              </div>
              <div>
                <p className="text-gray-400 mb-2">Ubicación</p>
                <p className="text-2xl font-bold text-accent">Medellín, Colombia</p>
              </div>
              <div className="pt-8 flex gap-8 justify-center">
                <a href="https://github.com/JuanmaFl" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-white transition font-semibold text-lg">
                  GitHub
                </a>
                <a href="https://linkedin.com/in/juanmafl" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-white transition font-semibold text-lg">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
