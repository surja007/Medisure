# Development Guide

## Project Structure

This is a monorepo containing both frontend and backend applications:

- **Frontend**: React + TypeScript + Vite application in `/frontend`
- **Backend**: Node.js + Express + TypeScript application in `/backend`

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB 4.4+
- npm or yarn

### Quick Setup
```bash
# Clone and setup
git clone <repository-url>
cd medishare
./setup.sh

# Start development
npm run dev
```

### Manual Setup
```bash
# Install all dependencies
npm run install:all

# Setup environment
cp backend/.env.example backend/.env
# Edit backend/.env with your MongoDB URI and JWT secret

# Start development servers
npm run dev
```

## Development Workflow

### Starting Development Servers
```bash
# Start both frontend and backend
npm run dev

# Or start individually
npm run frontend:dev  # http://localhost:5173
npm run backend:dev   # http://localhost:3001
```

### Building for Production
```bash
# Build both applications
npm run build

# Or build individually
npm run frontend:build
npm run backend:build
```

### Environment Variables

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:3001/api
```

#### Backend (.env)
```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/medishare
JWT_SECRET=your-super-secret-jwt-key-here
FRONTEND_URL=http://localhost:5173
```

## API Development

### Adding New Routes
1. Create route file in `backend/src/routes/`
2. Import and use in `backend/src/index.ts`
3. Add corresponding API calls in `frontend/src/lib/api.ts`

### Database Operations
- Use MongoDB native driver
- Database connection in `backend/src/config/database.ts`
- Indexes are automatically created on startup

## Frontend Development

### Adding Components
- UI components go in `frontend/src/components/ui/`
- Feature components go in appropriate subdirectories
- Use TypeScript interfaces for props

### State Management
- Global state: React Context
- Server state: TanStack Query
- Local state: useState/useReducer

### Styling
- Tailwind CSS for utility classes
- Shadcn/ui for component library
- Custom CSS in component files when needed

## Testing

### Frontend Testing
```bash
cd frontend
npm run test
```

### Backend Testing
```bash
cd backend
npm run test
```

## Deployment

### Frontend Deployment
```bash
npm run frontend:build
# Deploy contents of frontend/dist/
```

### Backend Deployment
```bash
npm run backend:build
npm run backend:start
```

## Common Issues

### MongoDB Connection
- Ensure MongoDB is running: `sudo systemctl start mongodb`
- Check connection string in `backend/.env`
- Verify database permissions

### Port Conflicts
- Frontend default: 5173
- Backend default: 3001
- Change ports in respective package.json scripts if needed

### CORS Issues
- Backend CORS is configured for `http://localhost:5173`
- Update `backend/src/index.ts` if frontend URL changes

## Code Style

### TypeScript
- Strict mode enabled
- Use interfaces for type definitions
- Avoid `any` type

### React
- Functional components with hooks
- Use custom hooks for reusable logic
- Props interfaces for all components

### Express
- Use middleware for common functionality
- Proper error handling
- Input validation on all routes

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "Add new feature"

# Push and create PR
git push origin feature/new-feature
```