import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { BLOG_POSTS } from '../constants';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <SectionHeader title="Writing" subtitle="Thoughts & Experiments" />
      
      <div className="grid gap-8">
        {BLOG_POSTS.map((post) => (
          <article 
            key={post.id} 
            className="group relative bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/[0.07] transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row md:items-baseline gap-4 text-sm text-slate-500 mb-3 font-mono">
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-emerald-500" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-emerald-500" />
                <span>{post.readTime}</span>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
              {post.title}
            </h2>

            <p className="text-slate-400 leading-relaxed mb-6">
              {post.excerpt}
            </p>

            <div className="flex justify-between items-center border-t border-white/5 pt-6">
              <div className="flex gap-2">
                {post.tags.map(tag => (
                  <span key={tag} className="text-xs font-medium text-emerald-400/80 bg-emerald-400/10 px-2 py-1 rounded">
                    #{tag}
                  </span>
                ))}
              </div>
              <span className="flex items-center gap-1 text-sm font-bold text-white group-hover:translate-x-1 transition-transform cursor-pointer">
                Read Post <ArrowRight size={16} className="text-emerald-400" />
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-slate-500 italic">More posts coming soon...</p>
      </div>
    </div>
  );
};

export default Blog;