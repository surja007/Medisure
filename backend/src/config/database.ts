import { MongoClient, Db } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/medishare';

let client: MongoClient;
let db: Db;

export async function connectToDatabase() {
  if (!client) {
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    db = client.db();
    
    // Create indexes
    await createIndexes();
  }
  return { client, db };
}

export function getDatabase(): Db {
  if (!db) {
    throw new Error('Database not connected. Call connectToDatabase first.');
  }
  return db;
}

async function createIndexes() {
  // User indexes
  await db.collection('users').createIndex({ email: 1 }, { unique: true });
  
  // Medicine indexes
  await db.collection('medicines').createIndex({ donorId: 1 });
  await db.collection('medicines').createIndex({ status: 1 });
  await db.collection('medicines').createIndex({ expiryDate: 1 });
  await db.collection('medicines').createIndex({ location: '2dsphere' });
  
  // Request indexes
  await db.collection('requests').createIndex({ medicineId: 1 });
  await db.collection('requests').createIndex({ requesterId: 1 });
  await db.collection('requests').createIndex({ status: 1 });
}