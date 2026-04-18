import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.post("/api/quote", async (req, res) => {
    const { name, email, phone, country, city, runnersCount, companionsCount, rooms, nights, people, checkIn, checkOut } = req.body;
    console.log(`Quote requested for ${name} (${email})`);
    
    // Generate quote via Gemini server-side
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

    // Create a flattened list of all races for backward compatibility with the current GS
    const allRaces = (people || []).flatMap((p: any) => p.races || []);
    const uniqueRaces = Array.from(new Set(allRaces));

    const googleScriptUrl = process.env.GOOGLE_SCRIPT_URL;
    
    if (googleScriptUrl) {
      try {
        fetch(googleScriptUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            name, 
            email, 
            phone, 
            country, 
            city, 
            runnersCount, 
            companionsCount, 
            rooms, 
            nights, 
            races: uniqueRaces,
            people, 
            quoteText 
          })
        }).catch(err => console.error("Google Script Error:", err));
      } catch (error) {
        console.error("Error initiating Google Script call:", error);
      }
    }

    res.json({ 
      success: true, 
      message: "Quote request processed!",
      quoteText
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { 
        middlewareMode: true,
        host: '0.0.0.0',
        port: 3000,
        hmr: process.env.DISABLE_HMR !== 'true'
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
