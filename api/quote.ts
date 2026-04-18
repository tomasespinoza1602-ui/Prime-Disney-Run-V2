import express from "express";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

// API route for quotes
app.post("/api/quote", async (req, res) => {
  const { name, email, phone, country, city, runnersCount, companionsCount, rooms, nights, people, checkIn, checkOut } = req.body;
  console.log(`Quote requested for ${name} (${email})`);
  
  let quoteText = "Tu cotización está siendo procesada. Un curador te contactará pronto.";
  
  const raceSummary = (people || []).map((p: any, i: number) => 
    `Persona ${i + 1} (${p.type === 'runner' ? 'Corredor' : 'Acompañante'}): ${p.type === 'runner' ? (p.races || []).join(", ") : 'Seguimiento y apoyo'}`
  ).join("\n");

  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    try {
      const ai = new GoogleGenAI(apiKey);
      const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
      
      const prompt = `
        Eres un curador de viajes de lujo para "Disney Run | Prime Experience 2027". Genera una COTIZACIÓN mágica y profesional en ESPAÑOL.
        
        Datos:
        Nombre: ${name}
        Email: ${email}
        Teléfono: ${phone}
        Grupo: ${runnersCount} corredores, ${companionsCount} acompañantes.
        Estancia: ${nights} noches (${checkIn} al ${checkOut}).
        Habitaciones: ${rooms}.
        Participantes: ${raceSummary}
        
        Instrucciones:
        1. Di hola de forma mágica.
        2. Menciona el Disney's Grand Floridian Resort & Spa.
        3. Dale un valor total aproximado (Base $800 + $400/noche/hab + Carreras: 5K $132, 10K $183, Half $264, Marathon $266, Goofy $520, Dopey $810).
        4. Solo texto plano, sin markdown. Máximo 250 palabras.
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      quoteText = response.text();
    } catch (err) {
      console.error("Gemini Error:", err);
    }
  }

  const googleScriptUrl = process.env.GOOGLE_SCRIPT_URL;
  if (googleScriptUrl) {
    try {
      // Create a flattened list of all races
      const allRaces = (people || []).flatMap((p: any) => p.races || []);
      const uniqueRaces = Array.from(new Set(allRaces));

      fetch(googleScriptUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name, email, phone, country, city, runnersCount, companionsCount, 
          rooms, nights, races: uniqueRaces, people, quoteText 
        })
      });
    } catch (error) {
      console.error("Google Script Error:", error);
    }
  }

  res.json({ success: true, quoteText });
});

export default app;
