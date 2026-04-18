import { Hotel, Trophy, Bus } from 'lucide-react';
import { motion } from 'motion/react';
import primeLogo from '../assets/Prime_Logo.png';

const inclusions = [
  {
    icon: Hotel,
    title: "Estancia de Lujo",
    description: "Habitaciones exclusivas en el Disney's Grand Floridian Resort & Spa.",
    tag: "Alojamiento Premium",
    color: "text-secondary",
    bgColor: "bg-secondary/10"
  },
  {
    icon: Trophy,
    title: "Inscripción a Carreras",
    description: "Registro garantizado para tus desafíos elegidos en runDisney.",
    tag: "Lugar Asegurado",
    color: "text-primary",
    bgColor: "bg-primary/10"
  },
  {
    icon: Bus,
    title: "Traslado a Parques",
    description: "Transporte complementario y fluido entre tu hotel y los parques.",
    tag: "Movilidad Total",
    color: "text-secondary",
    bgColor: "bg-secondary/10"
  }
];

export default function Inclusions() {
  return (
    <section id="inclusions-section" className="py-32 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <img 
            alt="Prime" 
            className="h-24 w-auto mx-auto mb-6" 
            src={primeLogo} 
            referrerPolicy="no-referrer"
          />
          <h2 className="font-serif text-7xl mb-6 text-on-background tracking-tight">
            <span className="italic">Prime</span> <span className="text-primary">Incluye</span>
          </h2>
          <p className="font-sans text-[10px] uppercase tracking-[0.6em] text-on-surface-variant font-black">EXCLUSIVO PARA NUESTROS CLIENTES</p>
          <div className="h-[2px] w-32 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-8"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {inclusions.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#f5f5f5] p-16 rounded-[48px] flex flex-col items-center text-center transition-all group border border-black/5 h-full"
            >
              <div className="w-16 h-16 rounded-xl bg-white/80 flex items-center justify-center mb-10 shadow-sm">
                <item.icon className={item.color} size={24} />
              </div>
              <h3 className="font-serif text-3xl mb-6 text-on-background">{item.title}</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-10 italic font-medium max-w-[240px]">
                {item.description}
              </p>
              <div className="mt-auto w-full">
                <div className="w-full h-[1px] bg-black/5 mb-8"></div>
                <div className={`text-[10px] font-sans uppercase tracking-[0.2em] ${item.color} font-black`}>
                  {item.tag}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
