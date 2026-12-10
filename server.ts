import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.post('/api/plan', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      // Client silently uses deterministic local planner
      res.status(204).end();
      return;
    }

    try {
      const { groupType, kidsAgeBand, duration, interests } = req.body ?? {};
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const prompt = [
        `Create a warm, realistic visit itinerary for EOD Subhash Park in Panchkuian, Civil Lines, Agra.`,
        `STRICT FACTS ONLY: Opening hours are 11:00 AM to 8:00 PM daily. Known features: boating inside the park, a children's play area, greenery/gardens, and food options inside the park.`,
        `DO NOT invent ticket prices, ride durations, morning walking hours, lifeguards, parking details, or animals.`,
        `Visitor selection: group=${String(groupType || 'Family with kids')}, kidsAge=${String(kidsAgeBand || 'None')}, duration=${String(duration || '2 hours')}, interests=${Array.isArray(interests) ? interests.join(', ') : 'Boating, Food'}.`,
        `Keep all time ranges strictly within 11:00 AM - 8:00 PM.`,
      ].join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              headline: { type: Type.STRING },
              bestTimeNote: { type: Type.STRING },
              blocks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    timeRange: { type: Type.STRING },
                    title: { type: Type.STRING },
                    activity: { type: Type.STRING },
                    tip: { type: Type.STRING },
                  },
                },
              },
              checklist: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      if (parsed && typeof parsed.headline === 'string' && Array.isArray(parsed.blocks)) {
        res.json(parsed);
        return;
      }
      res.status(204).end();
    } catch {
      // Silent fallback signal so visitor never sees a technical error
      res.status(204).end();
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
