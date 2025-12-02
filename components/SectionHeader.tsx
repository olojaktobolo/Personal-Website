import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, align = 'left' }) => {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <div className={`flex items-center gap-3 mb-3 ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
        <span className="h-px w-8 bg-emerald-500/50"></span>
        <h2 className="text-emerald-400 font-mono text-sm uppercase tracking-wider">{title}</h2>
        {align === 'center' && <span className="h-px w-8 bg-emerald-500/50"></span>}
      </div>
      {subtitle && (
        <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
          {subtitle}
        </h3>
      )}
    </div>
  );
};

export default SectionHeader;