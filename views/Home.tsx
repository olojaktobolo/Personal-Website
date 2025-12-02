import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  HERO_CONTENT, 
  ABOUT_CONTENT, 
  SKILL_CATEGORIES, 
  PROJECTS, 
  EXPERIENCE,
  SECTION_ICONS,
  CONTACT_INFO
} from '../constants';
import { Project } from '../types';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import { Download, Mail, ChevronRight, Terminal, TrendingUp, Cpu, Briefcase } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const Home: React.FC = () => {
  const [activeProjectFilter, setActiveProjectFilter] = useState<Project['category'] | 'All'>('All');

  const filteredProjects = activeProjectFilter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeProjectFilter);

  return (
    <div className="flex flex-col gap-24 md:gap-32 pb-24">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-6 overflow-hidden">
         {/* Background accent */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-slate-500/10 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center z-10 relative">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
             <motion.div variants={fadeInUp} className="inline-block px-3 py-1 mb-6 border border-emerald-500/30 rounded-full bg-emerald-900/10">
                <span className="text-emerald-400 text-xs font-mono font-medium tracking-wide">AVAILABLE FOR NEW PROJECTS</span>
             </motion.div>
             
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              {HERO_CONTENT.name}
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-emerald-400/90 mb-4 font-light">
              {HERO_CONTENT.tagline}
            </motion.p>
            
            <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
              {HERO_CONTENT.subtext}
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="#projects" 
                className="px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-dark-900 font-semibold rounded-lg transition-all shadow-lg shadow-emerald-500/20"
              >
                {HERO_CONTENT.ctaPrimary}
              </a>
              <a 
                href="/cv.pdf" 
                target="_blank"
                className="px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium rounded-lg transition-all flex items-center gap-2"
              >
                <Download size={18} />
                {HERO_CONTENT.ctaSecondary}
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader title="About Me" subtitle="Bridging Business Logic & Intelligent Systems" />
            <div className="prose prose-invert prose-p:text-slate-400 prose-lg">
              {ABOUT_CONTENT.bio.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className="mb-4">{paragraph}</p>
              ))}
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <div className="text-emerald-400 mb-2"><Briefcase size={24}/></div>
                <div className="text-sm text-slate-500 font-mono">Current</div>
                <div className="text-white font-medium">Vestas Data Engineer</div>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <div className="text-emerald-400 mb-2"><Cpu size={24}/></div>
                <div className="text-sm text-slate-500 font-mono">Focus</div>
                <div className="text-white font-medium">AI & Quant Systems</div>
              </div>
            </div>
          </div>
          <div className="relative group">
             {/* Decorative Elements */}
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-slate-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative h-96 w-full bg-dark-800 rounded-lg border border-white/10 overflow-hidden">
               {/* Placeholder for Profile Image */}
              <img 
                src="https://picsum.photos/800/800?grayscale" 
                alt="Oliver Hoffmann" 
                className="w-full h-full object-cover opacity-80 mix-blend-overlay hover:opacity-100 transition-opacity duration-500"
              />
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-dark-900 to-transparent">
                 <p className="text-emerald-400 font-mono text-sm">{ABOUT_CONTENT.education}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="max-w-7xl mx-auto px-6 w-full">
        <SectionHeader title="Technical Arsenal" subtitle="Tools & Technologies" align="center" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div key={idx} className="bg-dark-800/50 border border-white/5 p-6 rounded-xl hover:border-emerald-500/30 transition-colors">
              <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                {category.title}
              </h4>
              <div className="flex flex-wrap gap-2">
                {category.skills.map(skill => (
                  <span key={skill} className="px-3 py-1 bg-white/5 text-slate-400 text-sm rounded-md border border-white/5 hover:text-white transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="max-w-4xl mx-auto px-6 w-full">
        <SectionHeader title="Experience" subtitle="Professional Timeline" />
        
        <div className="relative border-l border-white/10 ml-3 md:ml-6 space-y-12">
          {EXPERIENCE.map((item, idx) => (
            <div key={item.id} className="relative pl-8 md:pl-12">
              <div className={`absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full border-2 ${item.highlight ? 'bg-emerald-500 border-emerald-500' : 'bg-dark-900 border-slate-600'}`}></div>
              
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                <h4 className="text-xl font-bold text-white">{item.role}</h4>
                <span className="text-emerald-400 font-mono text-sm">{item.period}</span>
              </div>
              
              <div className="text-slate-300 font-medium mb-2">{item.company}</div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="max-w-7xl mx-auto px-6 w-full">
        <SectionHeader title="Portfolio" subtitle="Featured Projects" align="center" />
        
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {['All', 'Professional', 'AI/Quant', 'Entrepreneurial', 'Tools'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveProjectFilter(filter as any)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeProjectFilter === filter
                  ? 'bg-emerald-500 text-dark-900 shadow-lg shadow-emerald-500/25'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              key={project.id}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CONTACT CTA */}
      <section id="contact" className="max-w-3xl mx-auto px-6 w-full text-center">
        <div className="bg-gradient-to-b from-white/5 to-transparent border border-white/10 p-12 rounded-2xl">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Collaborate?</h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            I'm currently open to discussing new opportunities in Data Engineering, Quant Systems, and AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href={`mailto:${CONTACT_INFO.email}`} 
              className="flex items-center justify-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-dark-900 font-bold rounded-lg transition-colors"
            >
              <Mail size={18} />
              Say Hello
            </a>
            <a 
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-dark-800 hover:bg-dark-700 border border-white/10 text-white font-medium rounded-lg transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;