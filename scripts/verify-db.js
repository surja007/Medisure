// MongoDB Database Verification Script for MediShare
// Run with: mongosh medishare scripts/verify-db.js

print("🔍 Verifying MediShare database setup...");

use('medishare');

print("\n📊 Collection Statistics:");
print(`Users: ${db.users.countDocuments()}`);
print(`Medicines: ${db.medicines.countDocuments()}`);
print(`Requests: ${db.requests.countDocuments()}`);
print(`Notifications: ${db.notifications.countDocuments()}`);

print("\n📋 Collection Indexes:");

print("\n👥 Users collection indexes:");
db.users.getIndexes().forEach(index => {
  print(`  - ${JSON.stringify(index.key)} ${index.unique ? '(unique)' : ''}`);
});

print("\n💊 Medicines collection indexes:");
db.medicines.getIndexes().forEach(index => {
  print(`  - ${JSON.stringify(index.key)} ${index['2dsphereIndexVersion'] ? '(geospatial)' : ''}`);
});

print("\n📝 Requests collection indexes:");
db.requests.getIndexes().forEach(index => {
  print(`  - ${JSON.stringify(index.key)}`);
});

print("\n🔔 Notifications collection indexes:");
db.notifications.getIndexes().forEach(index => {
  print(`  - ${JSON.stringify(index.key)}`);
});

print("\n👤 Sample Users:");
db.users.find({}, {password: 0}).forEach(user => {
  print(`  - ${user.name} (${user.email}) - Role: ${user.role}, Verified: ${user.verified}`);
});

print("\n💊 Sample Medicines:");
db.medicines.find({}).forEach(medicine => {
  print(`  - ${medicine.name} (${medicine.category}) - Status: ${medicine.status}, Expires: ${medicine.expiryDate.toISOString().split('T')[0]}`);
});

print("\n📝 Sample Requests:");
db.requests.find({}).forEach(request => {
  print(`  - Status: ${request.status}, Urgency: ${request.urgency}`);
});

print("\n🔔 Sample Notifications:");
db.notifications.find({}).forEach(notification => {
  print(`  - ${notification.title} (${notification.type}) - Read: ${notification.read}`);
});

print("\n✅ Database verification completed!");
print("\nDatabase is ready for MediShare application!");