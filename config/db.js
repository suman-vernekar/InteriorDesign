import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let memoryServer = null;

/**
 * Connect to MongoDB.
 * Priority:
 * 1. Explicit MONGODB_URI environment variable
 * 2. Local MongoDB daemon on mongodb://127.0.0.1:27017/interior_gardening_mern
 * 3. Embedded MongoMemoryServer backed by wiredTiger in server/.mongo-data
 */
export async function connectDB() {
  const configuredUri = process.env.MONGODB_URI?.trim();
  const localUri = 'mongodb://127.0.0.1:27017/interior_gardening_mern';

  if (configuredUri) {
    await mongoose.connect(configuredUri);
    console.log(`Connected to MongoDB at ${configuredUri}`);
    return { mode: 'external', uri: configuredUri };
  }

  try {
    await mongoose.connect(localUri, { serverSelectionTimeoutMS: 1500 });
    console.log(`Connected to local MongoDB at ${localUri}`);
    return { mode: 'local', uri: localUri };
  } catch {
    const dbPath = path.resolve(__dirname, '..', '.mongo-data');
    fs.mkdirSync(dbPath, { recursive: true });

    try {
      memoryServer = await MongoMemoryServer.create({
        instance: {
          dbName: 'interior_gardening_mern',
          dbPath,
          storageEngine: 'wiredTiger',
          launchTimeout: 30000,
        },
      });
    } catch (err) {
      console.warn('Persistent embedded MongoDB startup failed, falling back to in-memory:', err.message);
      memoryServer = await MongoMemoryServer.create({
        instance: { dbName: 'interior_gardening_mern', launchTimeout: 30000 },
      });
    }

    const uri = memoryServer.getUri('interior_gardening_mern');
    await mongoose.connect(uri);
    console.log(`Connected to embedded MongoDB (${uri})`);
    return { mode: 'embedded', uri };
  }
}

export async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
