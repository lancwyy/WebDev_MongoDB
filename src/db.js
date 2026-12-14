// Shared connection module: every exercise imports { client, dbName } from here
import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load .env from the project root (one level above /src)
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({
  path: path.resolve(__dirname, '../.env'),
  quiet: true,
});

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error('MONGODB_URI is not defined in .env (copy .env.example to .env first)');
  process.exit(1);
}

export const client = new MongoClient(uri);
export const dbName = 'mydb';
