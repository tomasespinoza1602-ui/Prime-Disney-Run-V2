import { motion } from 'motion/react';
import heroImg from '../assets/portada_disney_run.jpg';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover object-[30%_center]" 
          alt="Disney World Marathon Experience" 
          src={heroImg} 
          referrerPolicy="no-referrer"
        />
        {/* Cinematic dark overlay from edges */}
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40"></div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-5xl">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-6xl md:text-9xl leading-tight mb-12 tracking-tight text-white drop-shadow-2xl"
        >
          La Ruta a la <span className="italic block">Magia de Disney</span>
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex justify-center items-center mb-12"
        >
          <motion.button 
            onClick={() => document.getElementById('quote-section')?.scrollIntoView({ behavior: 'smooth' })}
            whileHover={{ scale: 1.05, filter: 'brightness(1.1)' }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-on-primary font-sans font-black px-20 py-8 rounded-full tracking-[0.3em] transition-all shadow-2xl shadow-primary/50 text-xl md:text-2xl uppercase border-2 border-primary/20 hover:border-white/20"
          >
            ASEGURA TU LUGAR
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="space-y-4"
        >
          <p className="font-sans font-extrabold text-2xl md:text-3xl text-white uppercase tracking-widest drop-shadow-md">
            Experiencia Prime: Maratón 2027
          </p>
          <p className="font-sans uppercase tracking-[0.8em] font-black text-lg md:text-xl text-white/90 drop-shadow-lg">
            Enero 2027 • Orlando
          </p>
        </motion.div>
      </div>
      
      <div className="absolute bottom-10 left-12 hidden md:block">
        <div className="flex items-center gap-4">
          <div className="w-12 h-[1px] bg-primary"></div>
          <span className="font-sans text-xs tracking-widest text-on-surface-variant uppercase font-bold">Desliza para explorar</span>
        </div>
      </div>
    </section>
  );
}
