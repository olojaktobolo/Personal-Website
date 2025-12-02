import React from 'react';
import { Project } from '../types';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group relative bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
          {project.title}
        </h3>
        {project.link && (
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-emerald-400 transition-colors"
          >
            <ArrowUpRight size={20} />
          </a>
        )}
      </div>
      
      <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.techStack.map((tech) => (
          <span 
            key={tech} 
            className="px-2 py-1 text-xs font-mono text-emerald-300 bg-emerald-900/20 border border-emerald-900/30 rounded"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;