import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const stats = [
  { label: 'AÑOS DE HISTORIA', value: '30+' },
  { label: 'PARQUES TEMÁTICOS', value: '4' },
  { label: 'MEDALLAS ÚNICAS', value: '6' },
  { label: 'KM DOPEY CHALLENGE', value: '78.2' },
];

export default function Stats() {
  return (
    <section className="py-24 bg-surface-container-low overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-black/5 flex flex-col items-center justify-center text-center group hover:shadow-xl transition-all duration-500"
            >
              <span className="font-serif text-5xl md:text-7xl mb-4 text-primary font-black italic block transition-transform group-hover:scale-110 duration-500">
                {stat.value}
              </span>
              <span className="font-sans text-[10px] md:text-xs tracking-[0.2em] font-black text-on-surface-variant uppercase">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <button 
            onClick={() => document.getElementById('quote-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative inline-flex items-center justify-center px-12 py-5 font-sans font-black tracking-[0.2em] text-white transition-all duration-500 bg-primary rounded-full overflow-hidden shadow-2xl hover:shadow-primary/40"
          >
            <span className="relative z-10 flex items-center gap-3">
              QUIERO VIVIRLO — COTIZAR MI PAQUETE
              <ArrowRight className="transition-transform duration-500 group-hover:translate-x-2" size={24} />
            </span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
