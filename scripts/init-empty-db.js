#!/usr/bin/env node

const { MongoClient } = require('mongodb');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/medishare';

async function initializeEmptyDatabase() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    console.log('🔌 Connecting to MongoDB...');
    await client.connect();
    
    const db = client.db();
    
    console.log('🗑️ Cleaning existing collections...');
    const collections = await db.listCollections().toArray();
    for (const collection of collections) {
      await db.collection(collection.name).drop();
    }
    
    console.log('📋 Creating collections...');
    
    // Create users collection with validation
    await db.createCollection('users', {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['email', 'password', 'name', 'role'],
          properties: {
            email: { bsonType: 'string', pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$' },
            password: { bsonType: 'string', minLength: 6 },
            name: { bsonType: 'string', minLength: 1 },
            role: { enum: ['donor', 'ngo', 'admin'] },
            verified: { bsonType: 'bool' }
          }
        }
      }
    });
    
    // Create medicines collection with validation
    await db.createCollection('medicines', {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['name', 'category', 'quantity', 'expiryDate', 'donorId', 'status'],
          properties: {
            name: { bsonType: 'string', minLength: 1 },
            category: { bsonType: 'string' },
            quantity: { bsonType: 'string' },
            expiryDate: { bsonType: 'date' },
            status: { enum: ['available', 'reserved', 'donated'] },
            location: {
              bsonType: 'object',
              properties: {
                type: { enum: ['Point'] },
                coordinates: {
                  bsonType: 'array',
                  minItems: 2,
                  maxItems: 2,
                  items: { bsonType: 'double' }
                }
              }
            }
          }
        }
      }
    });
    
    // Create requests collection
    await db.createCollection('requests', {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['medicineId', 'requesterId', 'donorId', 'status'],
          properties: {
            status: { enum: ['pending', 'approved', 'rejected', 'completed'] },
            urgency: { enum: ['low', 'medium', 'high'] }
          }
        }
      }
    });
    
    // Create notifications collection
    await db.createCollection('notifications');
    
    console.log('📊 Creating indexes...');
    
    // Users indexes
    await db.collection('users').createIndex({ email: 1 }, { unique: true });
    await db.collection('users').createIndex({ role: 1 });
    await db.collection('users').createIndex({ verified: 1 });
    await db.collection('users').createIndex({ createdAt: -1 });
    
    // Medicines indexes
    await db.collection('medicines').createIndex({ donorId: 1 });
    await db.collection('medicines').createIndex({ status: 1 });
    await db.collection('medicines').createIndex({ category: 1 });
    await db.collection('medicines').createIndex({ expiryDate: 1 });
    await db.collection('medicines').createIndex({ createdAt: -1 });
    await db.collection('medicines').createIndex({ location: '2dsphere' }); // Geospatial index
    await db.collection('medicines').createIndex({ donorId: 1, status: 1 }); // Compound index
    await db.collection('medicines').createIndex({ status: 1, expiryDate: 1 }); // Compound index
    
    // Requests indexes
    await db.collection('requests').createIndex({ medicineId: 1 });
    await db.collection('requests').createIndex({ requesterId: 1 });
    await db.collection('requests').createIndex({ donorId: 1 });
    await db.collection('requests').createIndex({ status: 1 });
    await db.collection('requests').createIndex({ createdAt: -1 });
    await db.collection('requests').createIndex({ donorId: 1, status: 1 }); // Compound index
    
    // Notifications indexes
    await db.collection('notifications').createIndex({ userId: 1 });
    await db.collection('notifications').createIndex({ read: 1 });
    await db.collection('notifications').createIndex({ createdAt: -1 });
    await db.collection('notifications').createIndex({ userId: 1, read: 1 }); // Compound index
    await db.collection('notifications').createIndex({ userId: 1, createdAt: -1 }); // Compound index
    
    console.log('✅ Empty database initialized successfully!');
    console.log('');
    console.log('🎉 Your MediShare database is ready!');
    console.log('');
    console.log('📊 Database structure:');
    console.log('   - users: User accounts with validation');
    console.log('   - medicines: Medicine donations with geospatial indexing');
    console.log('   - requests: Medicine requests');
    console.log('   - notifications: User notifications');
    console.log('');
    console.log('🚀 Next steps:');
    console.log('   1. Sign up with your own account');
    console.log('   2. Start donating medicines');
    console.log('   3. Test the full functionality');
    
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    process.exit(1);
  } finally {
    await client.close();
  }
}

initializeEmptyDatabase();