# MediShare Project Overview

## 🎯 Project Summary
MediShare is a medicine sharing platform that connects donors with NGOs and hospitals, helping reduce medicine waste while improving healthcare access.

## 🏗 Architecture
- **Frontend**: React + TypeScript + Vite + Tailwind CSS + Shadcn/ui
- **Backend**: Node.js + Express + TypeScript + MongoDB
- **Authentication**: JWT-based with bcryptjs password hashing
- **Database**: MongoDB with geospatial indexing for location-based queries

## 📂 Project Structure
```
medishare/
├── frontend/          # React application
├── backend/           # Express.js API server
├── docs/              # Documentation
├── package.json       # Monorepo configuration
└── setup.sh          # Quick setup script
```

## 🚀 Quick Start
```bash
# Setup everything
./setup.sh

# Start development
npm run dev
```

## 🔑 Key Features
- **User Authentication**: JWT-based auth with role-based access
- **Medicine Management**: CRUD operations for medicine donations
- **Location Services**: Geospatial queries for nearby medicines
- **Real-time Updates**: Live status updates for donations
- **Responsive Design**: Mobile-first UI with dark/light themes

## 🛠 Technology Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development
- Tailwind CSS for styling
- Shadcn/ui component library
- React Router for navigation
- TanStack Query for server state
- Leaflet for maps

### Backend
- Node.js with Express.js
- TypeScript for type safety
- MongoDB for data storage
- JWT for authentication
- bcryptjs for password hashing
- Helmet for security headers
- Rate limiting for API protection

## 📊 Database Schema
- **users**: User accounts with roles (donor/ngo/admin)
- **medicines**: Medicine donations with location data
- **requests**: Medicine requests from NGOs

## 🔐 Security Features
- Password hashing with bcryptjs
- JWT token authentication
- Rate limiting on API endpoints
- CORS configuration
- Input validation and sanitization
- Security headers with Helmet

## 🌍 Deployment Ready
- Production build scripts
- Environment configuration
- Docker support (can be added)
- CI/CD ready structure

## 📚 Documentation
- [Development Guide](docs/development-guide.md)
- [Database Schema](docs/database-schema.md)
- [API Documentation](README.md#-api-endpoints)

## 🤝 Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License
MIT License - see LICENSE file for details