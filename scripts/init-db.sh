#!/bin/bash

echo "🚀 Initializing MediShare MongoDB database..."

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "❌ MongoDB is not running. Please start MongoDB first:"
    echo "   sudo systemctl start mongod"
    exit 1
fi

echo "✅ MongoDB is running"

# Run the database setup script
echo "📋 Setting up collections and indexes..."
mongosh medishare scripts/setup-database.js

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 Database initialization completed successfully!"
    echo ""
    echo "📊 Database: medishare"
    echo "🏠 Host: localhost:27017"
    echo ""
    echo "Sample users created:"
    echo "👤 Admin: admin@medishare.com / admin123"
    echo "🎁 Donor: donor@example.com / admin123"  
    echo "🏥 NGO: ngo@helpinghands.org / admin123"
    echo ""
    echo "Next steps:"
    echo "1. Update backend/.env with: MONGODB_URI=mongodb://localhost:27017/medishare"
    echo "2. Start the application: npm run dev"
else
    echo "❌ Database initialization failed"
    exit 1
fi