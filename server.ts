import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for quotes
  app.post("/api/quote", async (req, res) => {
    const {
      runnersCount, companionsCount, people,
      name, email, phone, country, city, rooms, checkIn, checkOut, nights
    } = req.body;
    const runners = runnersCount;
    const nonRunners = companionsCount;
    const travelers = people;

    let aiQuote = "";
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });

        const prompt = `
          Eres un curador de viajes de lujo para "Disney Run | Prime Experience 2027". Genera una COTIZACIÓN mágica y profesional en ESPAÑOL.

          Datos:
          Corredores: ${runners}
          Acompañantes: ${nonRunners}
          Detalle: ${travelers.map((p: any, i: number) =>
            `Persona ${i + 1} (${p.type === 'runner' ? 'Corredor' : 'Acompañante'}): ${p.type === 'runner' ? (p.races || []).join(", ") : 'Seguimiento y apoyo'}`
          ).join("\n")}

          Incluye:
          1. Saludo cálido y temático.
          2. Desglose de lo seleccionado.
          3. Beneficios de hospedarse en el Grand Floridian durante el evento.
          4. Un mensaje motivador.
          5. Firma: Equipo Prime Experience.
        `;

        const result = await ai.models.generateContent({
          model: "gemini-2.0-flash",
          contents: [{ parts: [{ text: prompt }] }]
        });
        aiQuote = result.text || "";
      } catch (error) {
        console.error("Gemini Error:", error);
        aiQuote = "No pudimos generar una cotización mágica en este momento, pero nuestro equipo humano pronto se pondrá en contacto contigo.";
      }
    }

    // Google Scripts Logging
    const googleScriptUrl = process.env.GOOGLE_SCRIPT_URL;
    if (googleScriptUrl) {
      try {
        await fetch(googleScriptUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name, email, phone, country, city,
            runners, nonRunners, rooms, checkIn, checkOut, nights,
            travelers,
            aiQuote,
            timestamp: new Date().toISOString()
          })
        });
      } catch (error) {
        console.error("Google Script Error:", error);
      }
    }

    res.json({ quote: aiQuote });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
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
