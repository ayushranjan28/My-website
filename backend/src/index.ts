import express from 'express';
import cors from 'cors';
import { skills, projects, education, experience } from './data.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/skills', (_req, res) => res.json(skills));
app.get('/api/projects', (_req, res) => res.json(projects));
app.get('/api/education', (_req, res) => res.json(education));
app.get('/api/experience', (_req, res) => res.json(experience));

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) return res.status(400).json({ error: 'Missing fields' });
  return res.json({ ok: true });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});

export default app;

