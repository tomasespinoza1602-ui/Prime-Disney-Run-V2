import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import primeLogo from '../assets/Prime_Logo.png';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['course-selection', 'inclusions-section', 'package-details'];
      const scrollPosition = window.scrollY + 100;

      if (scrollPosition < 500) {
        setActiveSection('');
        return;
      }

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinkClass = (section: string) => {
    const isActive = activeSection === section;
    return `transition-all duration-300 font-medium pb-1 ${
      isActive 
        ? 'text-primary border-b-2 border-primary font-semibold' 
        : 'text-on-surface-variant hover:text-on-background'
    }`;
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl flex justify-between items-center px-6 md:px-12 py-6 border-b border-black/5">
      <div className="flex items-center gap-4">
        <img 
          alt="Prime Experience Logo" 
          className="h-12 w-auto cursor-pointer" 
          src={primeLogo} 
          referrerPolicy="no-referrer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        />
      </div>
      
      <div className="hidden md:flex items-center gap-8 font-sans text-sm tracking-tight">
        <a 
          className={`transition-all duration-300 font-medium pb-1 ${activeSection === '' ? 'text-primary border-b-2 border-primary font-semibold' : 'text-on-surface-variant hover:text-on-background'}`} 
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          Maratón 2027
        </a>
        <a className={navLinkClass('course-selection')} href="#course-selection">Carreras</a>
        <a className={navLinkClass('inclusions-section')} href="#inclusions-section">Información</a>
        <a className={navLinkClass('package-details')} href="#package-details">Experiencia Completa</a>
      </div>
      
      <div className="flex items-center gap-6">
        <motion.button 
          onClick={() => document.getElementById('quote-section')?.scrollIntoView({ behavior: 'smooth' })}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary text-on-primary font-sans font-extrabold px-6 py-2 rounded-full text-xs tracking-widest shadow-lg shadow-primary/20"
        >
          RESERVAR AHORA
        </motion.button>
      </div>
    </nav>
  );
}
