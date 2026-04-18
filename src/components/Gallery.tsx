import { motion } from 'motion/react';
const galleryImages = [
  { url: '/assets/rundisney-6.jpg', title: "Mágica Llegada" },
  { url: '/assets/Walt-Disney-World-Marathon_Full_23006.webp', title: "Carrera por el Castillo" },
  { url: '/assets/2025-runDisney-Kickoff-12-647x1024.webp', title: "Espíritu runDisney" },
  { url: '/assets/1-11.webp', title: "Momentos Épicos" },
  { url: '/assets/walt-disney-marathon.jpg', title: "El Gran Desafío" },
  { url: '/assets/alt_disney_marathon.png', title: "Maratón 2027" },
  { url: '/assets/Dopey_challenge_Disney_run.png', title: "Estatus Platino" },
  { url: '/assets/Goofy_challenge.png', title: "Doble Diversión" }
];

export default function Gallery() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl mb-6 text-on-background">Captura la <span className="italic text-primary">Emoción</span></h2>
          <p className="text-on-surface-variant font-sans font-medium max-w-2xl mx-auto italic">Momentos inolvidables forjados en el corazón de la magia.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative aspect-[3/4] rounded-3xl overflow-hidden group border border-black/5"
            >
              <img 
                src={img.url} 
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <p className="text-white font-serif text-xl italic">{img.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
