'use client';

interface SkillCardProps {
  category: string;
  skills: string[];
}

export default function SkillCard({ category, skills }: SkillCardProps) {
  const colorMap: { [key: string]: string } = {
    'Lenguajes': 'text-blue-400',
    'Frontend & Mobile': 'text-cyan-400',
    'Backend': 'text-green-400',
    'Bases de Datos': 'text-purple-400',
    'IA & Machine Learning': 'text-orange-400',
    'Cloud & DevOps': 'text-red-400',
  };

  const color = colorMap[category] || 'text-accent';

  return (
    <div className="bg-black bg-opacity-40 backdrop-blur-sm rounded-lg p-6 border border-opacity-20 border-white">
      <h3 className={`text-xl font-bold mb-4 ${color}`}>
        {category}
      </h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span key={skill} className="px-3 py-1 bg-accent text-dark text-sm font-semibold rounded-full">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
