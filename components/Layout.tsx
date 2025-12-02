import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Github, Linkedin, Mail, ChevronRight } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/#projects' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/#contact' },
  ];

  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    if (path.startsWith('/#')) {
      const id = path.substring(2);
      // If we are already on home, scroll to id
      if (location.pathname === '/') {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }
      // If we are on blog, Link will handle routing to /#id, but we need a timeout to wait for mount
      else {
        // Allow default behavior to occur
      }
    } else {
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-dark-900/80 backdrop-blur-md border-white/5 py-3'
            : 'bg-transparent border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <NavLink 
            to="/" 
            className="text-xl font-bold tracking-tight text-white flex items-center gap-2 group"
            onClick={() => handleNavClick('/')}
          >
            <span className="w-8 h-8 bg-emerald-500/10 rounded flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/20 transition-colors">OH</span>
            <span className="group-hover:text-emerald-400 transition-colors">Oliver Hoffmann</span>
          </NavLink>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              (link.path.startsWith('/#') && location.pathname === '/') ? (
                 <a
                  key={link.name}
                  href={link.path.substring(1)}
                  className="text-sm font-medium text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  {link.name}
                </a>
              ) : (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => handleNavClick(link.path)}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors ${
                      isActive && link.path !== '/#projects' && link.path !== '/#contact'
                        ? 'text-emerald-400'
                        : 'text-slate-400 hover:text-emerald-400'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              )
            ))}
            <a
              href="#contact"
              className="px-4 py-2 text-sm font-medium text-dark-900 bg-emerald-400 rounded hover:bg-emerald-300 transition-colors"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-300 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-dark-900 border-b border-white/5 px-6 py-4 flex flex-col space-y-4 shadow-2xl">
            {navLinks.map((link) => (
               (link.path.startsWith('/#') && location.pathname === '/') ? (
                 <a
                  key={link.name}
                  href={link.path.substring(1)}
                  onClick={() => handleNavClick(link.path)}
                  className="text-base font-medium text-slate-400 hover:text-emerald-400"
                >
                  {link.name}
                </a>
               ) : (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => handleNavClick(link.path)}
                  className="text-base font-medium text-slate-400 hover:text-emerald-400"
                >
                  {link.name}
                </NavLink>
               )
            ))}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-dark-800 border-t border-white/5 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-lg font-bold text-white mb-2">Oliver Hoffmann</h3>
              <p className="text-sm text-slate-500">
                Building intelligent systems & data-driven ventures.
              </p>
            </div>

            <div className="flex items-center gap-6">
              <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-emerald-400 transition-colors">
                <Github size={20} />
              </a>
              <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-emerald-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href={`mailto:${CONTACT_INFO.email}`} className="text-slate-500 hover:text-emerald-400 transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-white/5 text-center text-xs text-slate-600">
            &copy; {new Date().getFullYear()} Oliver Hoffmann. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;