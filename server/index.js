// --- load .env from the same folder ---
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import dotenv from 'dotenv';
dotenv.config({ path: path.join(__dirname, '.env') });

// --- deps ---
import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';

// --- app setup ---
const app = express();
const port = process.env.PORT || 8080;

if (!process.env.GEMINI_API_KEY) {
  console.error('❌ GEMINI_API_KEY is missing in server/.env');
  process.exit(1);
} else {
  console.log('✅ GEMINI_API_KEY loaded:', process.env.GEMINI_API_KEY.slice(0, 6) + '***');
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// --- CORS ---
const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS: ' + origin));
    }
  }
}));

app.use(express.json({ limit: '1mb' }));

// --- health ---
app.get('/api/health', (req, res) => res.json({ ok: true }));

// --- main AI route ---
app.post('/api/generate', async (req, res) => {
  try {
    const { task, data } = req.body || {};
    if (!task) return res.status(400).json({ error: 'Missing task' });

    // Use Flash for reliability/speed on free tier
    const modelName = 'gemini-1.5-flash';
    const model = genAI.getGenerativeModel({ model: modelName });

    const prompt = buildPrompt(task, data || {});
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    res.json({ text });
  } catch (err) {
    console.error('AI error:', err);
    res.status(500).json({
      error: 'Server error',
      message: err?.message,
      info: err?.errorDetails || null
    });
  }
});

// --- prompt builder ---
function buildPrompt(task, d) {
  switch (task) {
    case 'price-and-copy': {
      return `You are Mon, a renowned CS professor and successful car seller.
Generate:
1) A fair PRICE BAND and target LIST PRICE for a used vehicle in the US given the details.
2) 3 short Facebook Marketplace TITLE options.
3) A 200–300 word honest DESCRIPTION (no hype) with key features/maintenance.
4) 10 photo shot ideas (angles/checklist).
5) 5 negotiation talking points.
6) Red flags to disclose if applicable.

Vehicle:
Make: ${d.make || ''}
Model: ${d.model || ''}
Year: ${d.year || ''}
Trim: ${d.trim || ''}
Engine: ${d.engine || ''}
Drivetrain: ${d.drivetrain || ''}
Mileage: ${d.mileage || ''}
Condition: ${d.condition || ''}
ZIP (context only): ${d.zip || ''}
Recent maintenance: ${d.maintenance || ''}
Issues (be transparent): ${d.issues || ''}
Extras/notes: ${d.notes || ''}

Format clearly with markdown headings and bullet points.`;
    }
    case 'lead-reply': {
      return `You are Mon. Craft 3 concise, friendly reply options to the buyer message below.
- Ask 1 clarifying question if needed.
- Suggest next step (test drive time/place).
- Offer optional small deposit to hold (no pressure).
Vehicle: ${d.title || ''} | Price: ${d.price || ''}
Buyer message: "${d.message || ''}"
Reply in plain text separated by lines like: ---`;
    }
    case 'condition-checklist': {
      return `Create a pre-listing inspection checklist for a used car.
Sections: Exterior, Interior, Mechanical, Paperwork, Test Drive.
Add [ ] boxes and space for notes.
Vehicle: ${d.year || ''} ${d.make || ''} ${d.model || ''} (${d.trim || ''}).`;
    }
    case 'spanish-copy': {
      return `Write a bilingual (English + Spanish) Marketplace listing.
Keep it ethical and transparent.
Vehicle: ${d.year || ''} ${d.make || ''} ${d.model || ''}
Mileage: ${d.mileage || ''} | Condition: ${d.condition || ''}
Notes: ${d.notes || ''}
Provide:
- Title (EN/ES)
- 120–180 word description (EN)
- 120–180 word description (ES)`;
    }
    case 'image-captions': {
      return `Provide 8 short, honest photo captions for a vehicle listing that build trust.
Mention typical wear for age/miles if relevant.
Vehicle: ${d.year || ''} ${d.make || ''} ${d.model || ''}.`;
    }
    default: {
      return `User task: ${task}. Data: ${JSON.stringify(d)}. Produce a helpful, safe, ethical output.`;
    }
  }
}

// --- start server ---
app.listen(port, () => {
  console.log(`carflip-ai server running on http://localhost:${port}`);
});