#!/bin/bash

echo "🚀 Setting up MediShare with MongoDB..."

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend && npm install && cd ..

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend && npm install && cd ..

# Create backend .env file
echo "⚙️ Setting up backend environment..."
if [ ! -f backend/.env ]; then
    cp backend/.env.example backend/.env
    echo "✅ Created backend/.env file. Please update with your MongoDB URI and JWT secret."
else
    echo "⚠️ backend/.env already exists. Skipping..."
fi

echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Make sure MongoDB is running on your system"
echo "2. Update backend/.env with your MongoDB URI and JWT secret"
echo "3. Run 'npm run dev' to start both frontend and backend"
echo ""
echo "MongoDB installation (if needed):"
echo "- Ubuntu/Debian: sudo apt install mongodb"
echo "- macOS: brew install mongodb-community"
echo "- Windows: Download from https://www.mongodb.com/try/download/community"