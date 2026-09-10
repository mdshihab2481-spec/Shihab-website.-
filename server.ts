import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json());

const DATA_FILE = path.join(process.cwd(), 'data', 'visitors.json');

interface Visitor {
  id: string;
  name: string;
  initial: string;
  timestamp: number;
}

const DEFAULT_VISITORS: Visitor[] = [
  { id: '1', name: 'SHIHAB', initial: 'S', timestamp: 1788400000000 },
  { id: '2', name: 'RAHIM', initial: 'R', timestamp: 1788401000000 },
  { id: '3', name: 'AYAN', initial: 'A', timestamp: 1788402000000 },
  { id: '4', name: 'NABIL', initial: 'N', timestamp: 1788403000000 },
  { id: '5', name: 'MAYA', initial: 'M', timestamp: 1788404000000 },
  { id: '6', name: 'JAMIL', initial: 'J', timestamp: 1788405000000 },
  { id: '7', name: 'TARIQ', initial: 'T', timestamp: 1788406000000 },
];

function getVisitors(): Visitor[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Error reading visitors:', err);
  }
  return DEFAULT_VISITORS;
}

function saveVisitors(visitors: Visitor[]): void {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(visitors, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving visitors:', err);
  }
}

// 1. API: Get shared visitor history
app.get('/api/visitors', (_req, res) => {
  const visitors = getVisitors();
  res.json({ visitors });
});

// 2. API: Record a new visitor
app.post('/api/visitors', (req, res) => {
  const { name } = req.body || {};
  if (!name || typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'Name is required' });
  }

  // Filter to English letters and spaces only
  const cleanName = name.replace(/[^a-zA-Z\s]/g, '').trim().toUpperCase();
  if (!cleanName || cleanName.length === 0) {
    return res.status(400).json({ error: 'Name must contain English letters' });
  }

  const initial = cleanName.charAt(0).toUpperCase();
  const currentVisitors = getVisitors();

  // Deduplicate and move to head of recent visitors list
  const filtered = currentVisitors.filter(
    (v) => v.name.toUpperCase() !== cleanName
  );

  const newVisitor: Visitor = {
    id: Date.now().toString(),
    name: cleanName,
    initial,
    timestamp: Date.now(),
  };

  const updatedVisitors = [newVisitor, ...filtered].slice(0, 30);
  saveVisitors(updatedVisitors);

  res.json({ success: true, visitors: updatedVisitors, visitor: newVisitor });
});

// 3. API Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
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
