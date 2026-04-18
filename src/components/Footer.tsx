import { Share2, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-black/5 flex flex-col md:flex-row justify-between items-center px-12 py-16">
      <div className="mb-10 md:mb-0 text-center md:text-left">
        <span className="text-3xl font-serif text-on-background block mb-2">Prime Experience - Disney Maratón</span>
        <p className="text-on-surface-variant text-[10px] font-sans uppercase tracking-widest font-black">PRIME-PRODUCTION</p>
      </div>
      
      <div className="flex flex-col items-center gap-6">
        <div className="flex flex-wrap justify-center gap-8">
          {["Privacidad", "Términos", "Política Editorial", "Prensa"].map((link) => (
            <a key={link} className="text-on-surface-variant hover:text-primary transition-colors text-xs font-sans uppercase tracking-[0.05em] font-bold" href="#">
              {link}
            </a>
          ))}
        </div>
        <p className="text-on-surface-variant text-[10px] font-sans tracking-[0.05em] uppercase opacity-60 font-bold text-center">
          © 2027 PRIME EXPERIENCE. TODOS LOS DERECHOS RESERVADOS.
        </p>
      </div>
      
      <div className="mt-10 md:mt-0 flex gap-4">
        <motion.div 
          whileHover={{ scale: 1.1, borderColor: 'var(--color-secondary)' }}
          className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-on-surface-variant hover:text-secondary transition-all cursor-pointer"
        >
          <Share2 size={16} />
        </motion.div>
        <motion.div 
          whileHover={{ scale: 1.1, borderColor: 'var(--color-primary)' }}
          className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-on-surface-variant hover:text-primary transition-all cursor-pointer"
        >
          <Mail size={16} />
        </motion.div>
      </div>
    </footer>
  );
}
