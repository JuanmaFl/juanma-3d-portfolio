'use client';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
}

export default function ProjectCard({
  title,
  description,
  technologies,
  link,
}: ProjectCardProps) {
  return (
    <div className="bg-black bg-opacity-50 backdrop-blur-sm rounded-lg p-6 border border-opacity-20 border-accent hover:border-opacity-100 transition">
      <h3 className="text-2xl font-bold text-accent mb-3">{title}</h3>
      <p className="text-gray-300 mb-4 leading-relaxed">{description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {technologies.map((tech) => (
          <span key={tech} className="text-sm text-accent bg-accent bg-opacity-10 px-3 py-1 rounded">
            {tech}
          </span>
        ))}
      </div>
      {link && (
        <a href={link} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-white transition font-semibold">
          Ver proyecto
        </a>
      )}
    </div>
  );
}
