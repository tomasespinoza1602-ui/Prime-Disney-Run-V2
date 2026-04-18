import { Hotel, Trophy, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import roomImg from '../assets/habitacion.png';
import hotelImg from '../assets/hotel.png';
import poolImg from '../assets/piscina_hotel.png';
import kickoffImg from '../assets/2025-runDisney-Kickoff-12-647x1024.webp';
import marathonVibeImg from '../assets/walt-disney-marathon.jpg';

const hotelImages = [hotelImg, roomImg, poolImg, kickoffImg, marathonVibeImg];

export default function PackageDetails() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % hotelImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % hotelImages.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + hotelImages.length) % hotelImages.length);
  };

  return (
    <section id="package-details" className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-panel border border-black/5 shadow-2xl rounded-3xl p-12 md:p-20 flex flex-col md:flex-row items-center gap-16 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full -ml-48 -mb-48"></div>
          
          <div className="w-full md:w-1/2 z-10">
            <span className="text-secondary font-sans text-xs uppercase tracking-[0.4em] mb-6 block font-bold">Alojamiento Exclusivo</span>
            <h2 className="font-serif text-5xl md:text-7xl mb-8 text-on-background">
              Hospedaje de <br/><span className="italic text-primary">Lujo</span>
            </h2>
            <p className="font-sans text-xl text-on-surface-variant mb-10 leading-relaxed font-medium">
              Descansa en las habitaciones más exclusivas de Disney. Tu experiencia incluye exclusivamente el alojamiento de lujo y las inscripciones garantizadas a las carreras.
            </p>
            
            <ul className="space-y-6 mb-10">
              <li className="flex items-start gap-4 text-on-surface font-sans font-semibold">
                <Hotel className="text-primary mt-1" size={24} />
                <div>
                  <p className="text-lg">Disney's Grand Floridian Resort & Spa</p>
                  <p className="text-sm text-on-surface-variant font-medium">Habitaciones dobles con dos camas Queen, elegancia victoriana y servicio de primer nivel.</p>
                </div>
              </li>
              <li className="flex items-start gap-4 text-on-surface font-sans font-semibold">
                <Trophy className="text-primary mt-1" size={24} />
                <div>
                  <p className="text-lg">Inscripciones Garantizadas</p>
                  <p className="text-sm text-on-surface-variant font-medium">Tu lugar está asegurado en las carreras que elijas del fin de semana maratónico.</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="w-full md:w-1/2 relative z-10">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[500px] group bg-black/5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentImage}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="w-full h-full"
                >
                  <img 
                    className="w-full h-full object-cover select-none" 
                    src={hotelImages[currentImage]} 
                    alt={`Hotel image ${currentImage + 1}`} 
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle luxury overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                </motion.div>
              </AnimatePresence>
              
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 pointer-events-none"></div>

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                {hotelImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    className={`h-1.5 transition-all duration-500 rounded-full ${i === currentImage ? 'w-10 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'}`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>

              <button 
                onClick={prevImage}
                className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/20"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={nextImage}
                className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/20"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
