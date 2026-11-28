import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB, disconnectDB } from './config/db.js';
import { seedDatabase } from './data/seedData.js';
import { uploadsDir } from './middleware/upload.js';
import authRoutes from './routes/auth.js';
import contactsRoutes from './routes/contacts.js';
import interiorRoutes from './routes/interior.js';
import gardeningRoutes from './routes/gardening.js';
import placesRoutes from './routes/places.js';
import osmRoutes from './routes/osm.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(uploadsDir));

let dbInfo = { mode: 'starting' };

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'interior-gardening-mern', database: dbInfo.mode });
});

app.use('/api/auth', authRoutes);
app.use('/api/contacts', contactsRoutes);
app.use('/api/interior', interiorRoutes);
app.use('/api/gardening', gardeningRoutes);
app.use('/api/places', placesRoutes);
app.use('/api/osm', osmRoutes);

const clientDistPath = path.resolve(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

app.use((err, _req, res, _next) => {
  console.error('API Error:', err);
  if (err.name === 'MulterError') {
    return res.status(400).json({ error: `Upload error: ${err.message}` });
  }
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

async function start() {
  dbInfo = await connectDB();
  await seedDatabase();
  const httpServer = app.listen(PORT, () => {
    console.log(`Express API server running on http://localhost:${PORT} (MongoDB mode: ${dbInfo.mode})`);
  });

  const shutdown = async () => {
    httpServer.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
