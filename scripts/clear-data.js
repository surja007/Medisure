#!/usr/bin/env node

const { MongoClient } = require('mongodb');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/medishare';

async function clearAllData() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    console.log('🔌 Connecting to MongoDB...');
    await client.connect();
    
    const db = client.db();
    
    console.log('🗑️ Clearing all collections...');
    
    // Get all collections
    const collections = await db.listCollections().toArray();
    
    for (const collection of collections) {
      const collectionName = collection.name;
      console.log(`   Clearing ${collectionName}...`);
      await db.collection(collectionName).deleteMany({});
    }
    
    console.log('✅ All data cleared successfully!');
    console.log('');
    console.log('📊 Database is now empty and ready for fresh data.');
    console.log('');
    console.log('🚀 You can now:');
    console.log('   1. Sign up with your own account');
    console.log('   2. Start adding medicines');
    console.log('   3. Test the full functionality');
    
  } catch (error) {
    console.error('❌ Error clearing data:', error);
    process.exit(1);
  } finally {
    await client.close();
  }
}

clearAllData();