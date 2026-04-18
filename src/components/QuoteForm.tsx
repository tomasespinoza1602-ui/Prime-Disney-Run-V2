import { Info, Loader2, CheckCircle2, User, Users, Calendar as CalendarIcon, Moon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useMemo } from 'react';

interface Person {
  type: 'runner' | 'companion';
  races: string[];
}

const RACE_DATES: Record<string, { startDate: string, endDate: string, color: string }> = {
  "5K de Pluto": { startDate: '2027-01-07', endDate: '2027-01-07', color: 'bg-[#E31837]' },
  "10K de Chip 'n Dale": { startDate: '2027-01-08', endDate: '2027-01-08', color: 'bg-[#8E908F]' },
  "Medio Maratón": { startDate: '2027-01-09', endDate: '2027-01-09', color: 'bg-[#F9C54D]' },
  "Maratón WDW": { startDate: '2027-01-10', endDate: '2027-01-10', color: 'bg-[#83BDE9]' },
  "Desafío de Goofy": { startDate: '2027-01-09', endDate: '2027-01-10', color: 'bg-[#6A4794]' },
  "Desafío de Dopey": { startDate: '2027-01-07', endDate: '2027-01-10', color: 'bg-[#2A4539]' },
};

export default function QuoteForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    runnersCount: 1,
    companionsCount: 0,
    rooms: 1,
    checkIn: '',
    checkOut: '',
    people: [{ type: 'runner' as const, races: [] }] as Person[]
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Calculate nights
  const nightsCount = useMemo(() => {
    if (!formData.checkIn || !formData.checkOut) return 0;
    const start = new Date(formData.checkIn);
    const end = new Date(formData.checkOut);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  }, [formData.checkIn, formData.checkOut]);

  // Suggested dates based on races
  const suggestedDates = useMemo(() => {
    const allRaces = formData.people.flatMap(p => p.races);
    if (allRaces.length === 0) return null;

    let minDate: Date | null = null;
    let maxDate: Date | null = null;

    allRaces.forEach(race => {
      const raceData = RACE_DATES[race];
      if (raceData) {
        const start = new Date(raceData.startDate);
        const end = new Date(raceData.endDate);
        if (!minDate || start < minDate) minDate = start;
        if (!maxDate || end > maxDate) maxDate = end;
      }
    });

    if (!minDate || !maxDate) return null;

    // Standard recommendation: Arrive 2 days before first race, stay until 1 day after last race for recovery
    // (Adjusted to 1 day after last race to better fit typical marathon travel)
    const arrival = new Date(minDate);
    arrival.setDate(arrival.getDate() - 2);
    
    const departure = new Date(maxDate);
    departure.setDate(departure.getDate() + 1);

    // Hard requirement: Ensure minimum 4 nights in suggestion
    const tempStart = new Date(arrival);
    const tempEnd = new Date(departure);
    const diffTime = tempEnd.getTime() - tempStart.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 4) {
      departure.setTime(arrival.getTime() + (4 * 24 * 60 * 60 * 1000));
    }

    return {
      arrival: arrival.toISOString().split('T')[0],
      departure: departure.toISOString().split('T')[0]
    };
  }, [formData.people]);

  // Apply suggested dates
  const applyRecommendedDates = () => {
    if (suggestedDates) {
      setFormData(prev => ({
        ...prev,
        checkIn: suggestedDates.arrival,
        checkOut: suggestedDates.departure
      }));
    }
  };

  // Sync people array when counts change
  const handleCountChange = (type: 'runnersCount' | 'companionsCount', value: number) => {
    setFormData(prev => {
      const nextData = { ...prev, [type]: value };
      const totalCount = nextData.runnersCount + nextData.companionsCount;
      const newPeople = [...prev.people];
      
      // Add or remove people to match totalCount
      if (newPeople.length < totalCount) {
        for (let i = newPeople.length; i < totalCount; i++) {
          newPeople.push({ type: 'runner', races: [] });
        }
      } else if (newPeople.length > totalCount) {
        newPeople.splice(totalCount);
      }

      // Update types based on counts
      for (let i = 0; i < newPeople.length; i++) {
        if (i < nextData.runnersCount) {
          if (newPeople[i].type !== 'runner') {
            newPeople[i] = { type: 'runner', races: [] };
          }
        } else {
          if (newPeople[i].type !== 'companion') {
            newPeople[i] = { type: 'companion', races: [] };
          }
        }
      }

      return { ...nextData, people: newPeople };
    });
  };

  const handleRaceToggle = (personIndex: number, race: string) => {
    setFormData(prev => {
      const newPeople = [...prev.people];
      const person = { ...newPeople[personIndex] };
      person.races = person.races.includes(race)
        ? person.races.filter(r => r !== race)
        : [...person.races, race];
      newPeople[personIndex] = person;
      return { ...prev, people: newPeople };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    const hasAtLeastOneRunnerWithRace = formData.people.some(p => p.type === 'runner' && p.races.length > 0);
    
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Por favor completa toda la información de contacto.");
      return;
    }

    if (formData.runnersCount > 0 && !hasAtLeastOneRunnerWithRace) {
      alert("Por favor selecciona al menos una carrera para tus corredores.");
      return;
    }

    if (nightsCount < 4) {
      alert("El paquete requiere un mínimo de 4 noches de estancia.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          nights: nightsCount
        })
      });

      if (!response.ok) throw new Error('Error en el servidor');
      
      setIsSuccess(true);
    } catch (error) {
      console.error("Error generating or sending quote:", error);
      alert("Algo salió mal. Por favor intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <section className="py-32 px-6 md:px-12 bg-white" id="quote-section">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 md:p-12 rounded-3xl border border-black/5 shadow-2xl text-center"
          >
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="text-primary" size={40} />
            </div>
            <h2 className="font-serif text-4xl mb-6 text-on-background tracking-tight">Tu Itinerario Mágico Te Espera</h2>
            <p className="font-sans text-lg text-on-surface-variant mb-10 leading-relaxed font-medium">
              Gracias, {formData.name}. Hemos preparado una experiencia personalizada para tu grupo. 
              El presupuesto privado ha sido enviado directamente a <span className="text-primary font-bold">{formData.email}</span>.
            </p>
            <button 
              onClick={() => { setIsSuccess(false); window.location.reload(); }}
              className="bg-secondary text-on-primary font-sans font-extrabold px-10 py-4 rounded-full tracking-widest transition-all shadow-lg hover:shadow-secondary/20"
            >
              SOLICITAR OTRA COTIZACIÓN
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-32 px-6 md:px-12 bg-white" id="quote-section">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h4 className="font-sans text-secondary text-xs uppercase tracking-[0.5em] mb-4 font-black">Cotización Personalizada</h4>
          <h2 className="font-serif text-5xl md:text-6xl mb-6 text-on-background">Solicita Tu <br/><span className="italic text-primary neon-glow-pink">Cotización</span> Personalizada</h2>
          <p className="text-on-surface-variant font-sans font-medium max-w-2xl mx-auto italic">Permite que nuestros expertos diseñen el fin de semana de carreras elite para ti y tu equipo.</p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-6 md:p-12 rounded-[40px] border border-black/5 shadow-2xl relative overflow-hidden"
        >
          <form onSubmit={handleSubmit} className="space-y-12 relative z-10">
            {/* Step 1: Contact */}
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-sans font-black text-xs italic">1</div>
                <h3 className="font-sans text-xs uppercase tracking-[0.2em] font-black text-on-surface-variant">Datos de Contacto</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-2">
                  <label className="block text-[10px] font-sans uppercase tracking-[0.2em] text-on-surface-variant font-black">Nombre Completo</label>
                  <input 
                    required
                    value={formData.name}
                    onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-[#f8f8f8] border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-primary/10 transition-all outline-none" 
                    placeholder="Tu nombre" 
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-sans uppercase tracking-[0.2em] text-on-surface-variant font-black">Correo Electrónico</label>
                  <input 
                    required
                    value={formData.email}
                    onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-[#f8f8f8] border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-primary/10 transition-all outline-none" 
                    placeholder="nombre@ejemplo.com" 
                    type="email"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-sans uppercase tracking-[0.2em] text-on-surface-variant font-black">Número de Teléfono</label>
                  <input 
                    required
                    value={formData.phone}
                    onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full bg-[#f8f8f8] border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-primary/10 transition-all outline-none" 
                    placeholder="+1 (555) 000-0000" 
                    type="tel"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="block text-[10px] font-sans uppercase tracking-[0.2em] text-on-surface-variant font-black">País</label>
                  <input 
                    required
                    value={formData.country}
                    onChange={e => setFormData(prev => ({ ...prev, country: e.target.value }))}
                    className="w-full bg-[#f8f8f8] border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-primary/10 transition-all outline-none" 
                    placeholder="Ej: México" 
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-sans uppercase tracking-[0.2em] text-on-surface-variant font-black">Ciudad</label>
                  <input 
                    required
                    value={formData.city}
                    onChange={e => setFormData(prev => ({ ...prev, city: e.target.value }))}
                    className="w-full bg-[#f8f8f8] border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-primary/10 transition-all outline-none" 
                    placeholder="Ej: CDMX" 
                    type="text"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Group Config */}
            <div className="space-y-8 pt-8 border-t border-black/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-sans font-black text-xs italic">2</div>
                <h3 className="font-sans text-xs uppercase tracking-[0.2em] font-black text-on-surface-variant">Configuración de Grupo</h3>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="space-y-2">
                  <label className="block text-[10px] font-sans uppercase tracking-[0.2em] text-on-surface-variant font-black">Corredores</label>
                  <select 
                    value={formData.runnersCount}
                    onChange={e => handleCountChange('runnersCount', parseInt(e.target.value))}
                    className="w-full bg-white border border-black/10 rounded-2xl p-4 text-sm outline-none appearance-none font-bold shadow-sm"
                  >
                    {[0, 1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} Corredor{n !== 1 ? 'es' : ''}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-sans uppercase tracking-[0.2em] text-on-surface-variant font-black">Acompañantes</label>
                  <select 
                    value={formData.companionsCount}
                    onChange={e => handleCountChange('companionsCount', parseInt(e.target.value))}
                    className="w-full bg-white border border-black/10 rounded-2xl p-4 text-sm outline-none appearance-none font-bold shadow-sm"
                  >
                    {[0, 1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} Acompañante{n !== 1 ? 's' : ''}</option>)}
                  </select>
                </div>
                <div className="space-y-2 col-span-2 lg:col-span-1">
                  <div className="p-4 bg-secondary/5 rounded-2xl border border-secondary/10">
                    <p className="text-[10px] text-secondary font-black uppercase mb-1">Nota para Niños</p>
                    <p className="text-[10px] text-on-surface-variant font-medium italic leading-tight">Menores de 3 años entran gratis a los parques. No incluirlos en el contador si no requieren cama propia.</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Step 3: People Selection */}
            <div className="space-y-12 pt-8 border-t border-black/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-sans font-black text-xs italic">3</div>
                <h3 className="font-sans text-xs uppercase tracking-[0.2em] font-black text-on-surface-variant">Detalle de Participantes</h3>
              </div>
              
              <div className="space-y-12">
                {formData.people.map((person, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6 pb-8 border-b border-black/5 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${person.type === 'runner' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'}`}>
                        {person.type === 'runner' ? <User size={20} /> : <Users size={20} />}
                      </div>
                      <div>
                        <h3 className="font-serif text-2xl italic text-on-background">Persona {index + 1}</h3>
                        <span className={`text-[9px] font-sans font-black uppercase tracking-widest px-2 py-0.5 rounded ${person.type === 'runner' ? 'bg-primary text-white' : 'bg-secondary text-white'}`}>
                          {person.type === 'runner' ? 'Corredor' : 'Acompañante'}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="block text-[10px] font-sans uppercase tracking-[0.2em] text-on-surface-variant font-black">Selecciona Carrera(s) o Rol</label>
                      
                      {person.type === 'runner' ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          {Object.keys(RACE_DATES).map((race, i) => (
                            <label key={i} className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer hover:shadow-lg transition-all border ${person.races.includes(race) ? 'bg-primary/5 border-primary/40' : 'bg-[#fcfcfc] border-black/10'}`}>
                              <div className="flex items-center gap-3">
                                <input 
                                  checked={person.races.includes(race)}
                                  onChange={() => handleRaceToggle(index, race)}
                                  className="rounded text-primary focus:ring-primary size-5 border-black/20" 
                                  type="checkbox" 
                                />
                                <span className={`text-xs font-sans font-black ${person.races.includes(race) ? 'text-primary' : 'text-on-surface-variant'}`}>{race}</span>
                              </div>
                              <span className={`text-[8px] font-sans font-black px-2 py-1 rounded text-white ${RACE_DATES[race].color}`}>
                                {RACE_DATES[race].startDate.split('-').slice(1).reverse().join('/')}
                                {RACE_DATES[race].startDate !== RACE_DATES[race].endDate && ` - ${RACE_DATES[race].endDate.split('-').slice(1).reverse().join('/')}`}
                              </span>
                            </label>
                          ))}
                        </div>
                      ) : (
                        <div className="p-6 bg-secondary/5 border border-secondary/20 rounded-3xl flex items-center gap-4">
                          <CheckCircle2 className="text-secondary" size={24} />
                          <div>
                            <p className="text-sm font-sans font-black text-secondary uppercase tracking-widest">Acompañante / Soporte</p>
                            <p className="text-[10px] text-on-surface-variant font-bold italic">Acceso VIP a zonas de espectadores, transporte privado y alojamiento de lujo compartiendo magia.</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Step 4: Hotel & Dates */}
            <div className="space-y-8 pt-8 border-t border-black/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-sans font-black text-xs italic">4</div>
                <h3 className="font-sans text-xs uppercase tracking-[0.2em] font-black text-on-surface-variant uppercase tracking-[0.2em]">Hospedaje y Noches</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Habitaciones */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-sans uppercase tracking-[0.2em] text-on-surface-variant font-black underline decoration-primary decoration-2 underline-offset-4">Habitaciones</label>
                  <select 
                    value={formData.rooms}
                    onChange={e => setFormData(prev => ({ ...prev, rooms: parseInt(e.target.value) }))}
                    className="w-full bg-white border border-black/20 rounded-2xl p-4 text-sm outline-none appearance-none font-bold shadow-sm"
                  >
                    {[1, 2, 3, 4].map(n => <option key={n} value={n}>{n} Habitación{n !== 1 ? 'es' : ''}</option>)}
                  </select>
                  <p className="text-[9px] text-on-surface-variant font-black mt-1 italic">Doble (2 camas Queen size)</p>
                </div>

                {/* Check-In */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-sans uppercase tracking-[0.2em] text-on-surface-variant font-black underline decoration-primary decoration-2 underline-offset-4">Check-In</label>
                  <div className="relative">
                    <input 
                      required
                      type="date"
                      value={formData.checkIn}
                      onChange={e => setFormData(prev => ({ ...prev, checkIn: e.target.value }))}
                      className="w-full bg-[#f8f8f8] border border-black/10 rounded-2xl p-4 text-sm outline-none focus:ring-2 focus:ring-primary/10 transition-all font-bold cursor-pointer"
                    />
                  </div>
                </div>

                {/* Check-Out */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-sans uppercase tracking-[0.2em] text-on-surface-variant font-black underline decoration-primary decoration-2 underline-offset-4">Check-Out</label>
                  <div className="relative">
                    <input 
                      required
                      type="date"
                      value={formData.checkOut}
                      onChange={e => setFormData(prev => ({ ...prev, checkOut: e.target.value }))}
                      className="w-full bg-[#f8f8f8] border border-black/10 rounded-2xl p-4 text-sm outline-none focus:ring-2 focus:ring-primary/10 transition-all font-bold cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Total Noches & Recommended Dates Alert */}
              <div className="space-y-4">
                <div className={`flex items-center justify-between p-6 rounded-3xl border transition-all ${nightsCount >= 4 ? 'bg-primary/5 border-primary/20' : 'bg-red-50 border-red-100'}`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${nightsCount >= 4 ? 'bg-primary/10 text-primary' : 'bg-red-100 text-red-500'}`}>
                      <Moon size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-sans font-black uppercase tracking-widest text-on-surface-variant">Estancia Total</p>
                      <p className={`text-2xl font-sans font-black ${nightsCount >= 4 ? 'text-primary' : 'text-red-600'}`}>
                        {nightsCount || '0'} Noches
                        {nightsCount > 0 && nightsCount < 4 && (
                          <span className="ml-3 text-xs italic opacity-70">(Se requiere un mínimo de 4 noches)</span>
                        )}
                      </p>
                    </div>
                  </div>
                  {nightsCount >= 4 && <CheckCircle2 className="text-primary" size={24} />}
                </div>

                <AnimatePresence>
                  {suggestedDates && (formData.checkIn !== suggestedDates.arrival || formData.checkOut !== suggestedDates.departure) && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-6 bg-primary/5 rounded-[32px] border border-dashed border-primary/30 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          <CalendarIcon size={20} />
                        </div>
                        <div>
                          <p className="text-xs font-sans font-black text-on-background uppercase tracking-wider">Fechas Recomendadas</p>
                          <p className="text-sm font-serif italic text-on-surface-variant">Según las carreras seleccionadas, te sugerimos del {suggestedDates.arrival} al {suggestedDates.departure}.</p>
                        </div>
                      </div>
                      <button 
                        type="button"
                        onClick={applyRecommendedDates}
                        className="bg-primary text-white text-[10px] font-sans font-black uppercase tracking-widest px-6 py-3 rounded-xl hover:scale-105 transition-transform shadow-lg shadow-primary/20 flex items-center gap-2"
                      >
                        APLICAR FECHAS <Sparkles size={14} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            
            <div className="flex flex-col gap-6 pt-8">
              <div className="p-8 bg-[#fdfdfd] border border-black/5 rounded-[40px] flex items-center gap-8 shadow-inner overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl -mr-16 -mt-16"></div>
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Info className="text-primary" size={28} />
                </div>
                <p className="text-[11px] font-sans uppercase tracking-[0.15em] text-on-surface-variant font-black leading-relaxed">
                  Importante: Vuelos transatlánticos y domésticos no están incluidos. <br/>
                  <span className="text-secondary">Nota: Los cupos a las carreras son extremadamente limitados y se asignan por orden de solicitud.</span>
                </p>
              </div>
              
              <motion.button 
                disabled={isSubmitting || nightsCount < 4}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full bg-primary text-on-primary font-sans font-black py-7 rounded-[32px] tracking-[0.4em] shadow-2xl shadow-primary/30 transition-all flex items-center justify-center gap-4 disabled:opacity-50 disabled:cursor-not-allowed text-xl" 
                type="submit"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={28} />
                    DISEÑANDO TU ITINERARIO...
                  </>
                ) : (
                  "SOLICITA TU COTIZACIÓN"
                )}
              </motion.button>
              {nightsCount < 4 && nightsCount > 0 && (
                <p className="text-center text-xs font-sans font-black text-secondary uppercase tracking-widest">Se requiere un mínimo de 4 noches para procesar la cotización.</p>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
