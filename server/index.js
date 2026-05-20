/**
 * GT 650 API stub — Express + MySQL-ready architecture
 * Run: cd server && npm install && npm start
 */
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'gt650-api' });
});

app.get('/api/accessories', (_req, res) => {
  res.json({
    message: 'Connect MySQL — use same schema as src/data/accessories.js',
  });
});

app.get('/api/community/posts', (_req, res) => {
  res.json([]);
});

app.post('/api/community/posts', (req, res) => {
  res.status(201).json({ id: Date.now(), ...req.body });
});

app.post('/api/ai/chat', (req, res) => {
  const { message } = req.body;
  res.json({
    reply: `GT 650 API received: "${message}". Wire Gemini/OpenAI key on server.`,
  });
});

app.listen(PORT, () => {
  console.log(`GT 650 API running on http://localhost:${PORT}`);
});
