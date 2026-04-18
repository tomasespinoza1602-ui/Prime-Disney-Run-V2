import { motion } from 'motion/react';
import plutoImg from '../assets/Disney_5k_2.png';
import chipDaleImg from '../assets/Disney_10k.png';
import halfImg from '../assets/Disney_half_marathon.png';
import marathonImg from '../assets/alt_disney_marathon.png';
import goofyImg from '../assets/Goofy_challenge.png';
import dopeyImg from '../assets/Dopey_challenge_Disney_run.png';

const races = [
  {
    id: 'pluto',
    title: "5K de Pluto",
    date: "7 de Enero, 2027",
    distance: "5 Kilómetros • Diversión Familiar",
    description: "Únete al fiel amigo de Mickey para una carrera por Epcot. Pura energía para toda la familia.",
    image: plutoImg,
    color: "text-secondary"
  },
  {
    id: 'chip-dale',
    title: "10K de Chip 'n Dale",
    date: "8 de Enero, 2027",
    distance: "10 Kilómetros • Dúo Dinámico",
    description: "Doble diversión y doble travesura. Un recorrido escénico a través de los estudios con nuestra pareja de ardillas favorita.",
    image: chipDaleImg,
    color: "text-primary"
  },
  {
    id: 'half',
    title: "Medio Maratón",
    date: "9 de Enero, 2027",
    distance: "21 Kilómetros • Camino Real",
    description: "Una carrera majestuosa organizada por Donald y Daisy. Cruza por el Castillo de Cenicienta en esta travesía clásica.",
    image: halfImg,
    color: "text-secondary"
  },
  {
    id: 'marathon',
    title: "Maratón WDW",
    date: "10 de Enero, 2027",
    distance: "42 Kilómetros • El Clásico",
    description: "El evento principal con Mickey y Minnie. 42 km a través de los cuatro parques en la carrera más mágica del mundo.",
    image: marathonImg,
    color: "text-primary"
  },
  {
    id: 'goofy',
    title: "Desafío de Goofy",
    date: "9 y 10 de Enero, 2027",
    distance: "63.2 Kilómetros • Doble Diversión",
    description: "Vuélvete un poco loco. Completa el medio maratón y el maratón en días consecutivos para obtener este prestigioso honor.",
    image: goofyImg,
    color: "text-secondary"
  },
  {
    id: 'dopey',
    title: "Desafío de Dopey",
    date: "7 al 10 de Enero, 2027",
    distance: "78.2 Kilómetros • Estatus Platino",
    description: "El pináculo de runDisney. Cuatro días, seis medallas y una vida de orgullo organizada por el propio Dopey.",
    image: dopeyImg,
    color: "text-primary",
    ultimate: true
  }
];

export default function CourseSelection() {
  return (
    <section id="course-selection" className="py-32 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="font-serif text-5xl mb-6 sparkle-accent inline-block text-on-background">
              Selección de <br/><span className="italic text-primary neon-glow-pink">Carreras</span> <span className="italic text-secondary">2027</span>
            </h2>
            <p className="text-on-surface-variant font-sans font-medium">
              Seis desafíos oficiales, cada uno organizado por un ícono legendario. Desde calentamientos divertidos hasta la prueba definitiva de resistencia.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {races.map((race, index) => (
            <motion.div 
              key={race.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={`bg-surface-container rounded-2xl border border-black/5 p-6 flex flex-col items-center text-center transition-all duration-500 hover:shadow-2xl hover:border-primary/20 relative ${race.ultimate ? 'bg-surface-container-high border-2 border-primary/20 shadow-lg' : ''}`}
            >
              {race.ultimate && (
                <div className="absolute -top-3 right-6 bg-primary text-on-primary px-3 py-1 rounded-full text-[8px] font-bold tracking-widest uppercase">
                  Elite
                </div>
              )}
              <div className="w-full aspect-square overflow-hidden rounded-xl mb-6 shadow-sm">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.7 }}
                  alt={race.title} 
                  className="w-full h-full object-cover" 
                  src={race.image}
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className={`${race.color} text-[10px] font-sans uppercase tracking-widest mb-1 font-black`}>
                {race.date}
              </span>
              <span className="text-[9px] font-sans uppercase tracking-[0.2em] mb-2 text-on-surface-variant/60 font-medium">
                {race.distance}
              </span>
              <h3 className="font-serif text-2xl mb-4 italic text-on-background">{race.title}</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed font-medium">
                {race.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
