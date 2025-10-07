// Test MongoDB connection for MediShare backend
const { MongoClient } = require('mongodb');
require('dotenv').config({ path: '../backend/.env' });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/medishare';

async function testConnection() {
  console.log('🔌 Testing MongoDB connection...');
  console.log(`📍 URI: ${MONGODB_URI}`);
  
  let client;
  
  try {
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    
    const db = client.db();
    
    // Test basic operations
    const collections = await db.listCollections().toArray();
    console.log(`✅ Connected successfully!`);
    console.log(`📊 Found ${collections.length} collections:`);
    
    for (const collection of collections) {
      const count = await db.collection(collection.name).countDocuments();
      console.log(`   - ${collection.name}: ${count} documents`);
    }
    
    // Test a simple query
    const userCount = await db.collection('users').countDocuments();
    const medicineCount = await db.collection('medicines').countDocuments();
    
    console.log('\n📈 Quick Stats:');
    console.log(`   Users: ${userCount}`);
    console.log(`   Medicines: ${medicineCount}`);
    
    // Test geospatial query
    const nearbyMedicines = await db.collection('medicines').find({
      location: {
        $near: {
          $geometry: { type: 'Point', coordinates: [-74.006, 40.7128] },
          $maxDistance: 5000 // 5km
        }
      }
    }).toArray();
    
    console.log(`   Medicines near NYC: ${nearbyMedicines.length}`);
    
    console.log('\n🎉 Database connection test passed!');
    
  } catch (error) {
    console.error('❌ Connection test failed:', error.message);
    process.exit(1);
  } finally {
    if (client) {
      await client.close();
    }
  }
}

testConnection();