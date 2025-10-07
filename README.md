# MediShare - Medicine Sharing Platform

A modern React-based web application that connects medicine donors with verified NGOs and hospitals, helping reduce medicine waste while improving healthcare access for those in need.

## 🏥 Overview

MediShare is a community-driven platform that enables individuals to donate unused, unexpired medicines to verified NGOs and hospitals. The platform prioritizes safety, transparency, and ease of use to create a trusted ecosystem for medicine sharing.

## ✨ Features

### For Donors
- **Medicine Donation**: Upload details and photos of unused medicines
- **Location-based Pickup**: Set pickup locations for convenient collection
- **Safety Guidelines**: Clear guidelines for safe medicine donation
- **Impact Tracking**: See the difference your donations make

### For NGOs/Hospitals
- **Verified Access**: Undergo verification process for trusted access
- **Medicine Browsing**: Browse available medicines by category and location
- **Request System**: Request specific medicines needed
- **Inventory Management**: Track received donations

### Platform Features
- **Interactive Map**: Leaflet-based mapping for location services
- **Real-time Updates**: Live updates on medicine availability
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Dark/Light Theme**: Theme switching with next-themes
- **Form Validation**: Robust form handling with React Hook Form + Zod
- **Toast Notifications**: User feedback with Sonner and custom toasts

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **React Router DOM** - Client-side routing
- **TanStack Query** - Server state management

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing

### UI/UX
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/ui** - High-quality React components
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icons
- **Next Themes** - Theme management

### Forms & Validation
- **React Hook Form** - Performant forms with easy validation
- **Zod** - TypeScript-first schema validation
- **@hookform/resolvers** - Form validation resolvers

### Maps & Location
- **Leaflet** - Interactive maps
- **React Leaflet** - React components for Leaflet

### Charts & Data Visualization
- **Recharts** - Composable charting library

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB 4.4+
- npm or yarn or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd medishare
   ```

2. **Quick setup (recommended)**
   ```bash
   ./setup.sh
   ```

3. **Manual setup**
   ```bash
   # Install all dependencies
   npm run install:all
   
   # Set up environment variables
   cp backend/.env.example backend/.env
   ```

4. **Configure MongoDB**
   - Install MongoDB on your system:
     - **Ubuntu/Debian**: `sudo apt install mongodb`
     - **macOS**: `brew install mongodb-community`
     - **Windows**: Download from [MongoDB Community](https://www.mongodb.com/try/download/community)
   - Start MongoDB service: `sudo systemctl start mongod`
   - Initialize database: `./scripts/db-manager.sh init`
   - Update `backend/.env` with your MongoDB URI and JWT secret

5. **Start the application**
   ```bash
   # Start both frontend and backend
   npm run dev
   
   # Or start separately:
   npm run frontend:dev   # Frontend (http://localhost:5173)
   npm run backend:dev    # Backend (http://localhost:3001)
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
├── frontend/         # React frontend application
│   ├── src/
│   │   ├── assets/           # Static assets (images, etc.)
│   │   ├── components/       # Reusable React components
│   │   │   ├── dashboard/    # Dashboard components
│   │   │   ├── forms/        # Form components
│   │   │   ├── layout/       # Layout components
│   │   │   ├── map/          # Map-related components
│   │   │   ├── medicine/     # Medicine-specific components
│   │   │   ├── theme/        # Theme provider and components
│   │   │   └── ui/           # Shadcn/ui components
│   │   ├── hooks/            # Custom React hooks
│   │   ├── lib/              # Utility functions and configurations
│   │   ├── pages/            # Page components
│   │   └── main.tsx          # Application entry point
│   ├── public/               # Static public assets
│   └── package.json          # Frontend dependencies
├── backend/          # Express.js backend application
│   ├── src/
│   │   ├── config/           # Database and app configuration
│   │   ├── middleware/       # Express middleware
│   │   ├── routes/           # API route handlers
│   │   └── index.ts          # Server entry point
│   └── package.json          # Backend dependencies
├── docs/             # Documentation
└── package.json      # Root package.json for monorepo
```

## 🔧 Available Scripts

### Root Level (Monorepo)
- `npm run dev` - Start both frontend and backend concurrently
- `npm run build` - Build both frontend and backend
- `npm run install:all` - Install dependencies for both projects
- `npm run clean` - Clean all node_modules and dist folders

### Frontend
- `npm run frontend:dev` - Start frontend development server
- `npm run frontend:build` - Build frontend for production
- `npm run frontend:preview` - Preview frontend production build

### Backend
- `npm run backend:dev` - Start backend development server
- `npm run backend:build` - Build backend for production
- `npm run backend:start` - Start production backend server

## 🎨 UI Components

The project uses Shadcn/ui components built on top of Radix UI primitives:

- **Layout**: Headers, navigation, sidebars
- **Forms**: Input fields, selects, checkboxes, radio groups
- **Feedback**: Alerts, toasts, progress indicators
- **Overlays**: Modals, popovers, tooltips
- **Data Display**: Tables, cards, badges
- **Navigation**: Tabs, breadcrumbs, pagination

## 🗺 Maps Integration

- **Leaflet** for interactive maps
- **React Leaflet** for React integration
- Location-based medicine pickup and delivery
- Geolocation services for user convenience


### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `GET /api/auth/profile` - Get user profile
- `POST /api/auth/signout` - User logout

### Medicine Management
- `GET /api/medicine` - Get all medicines (with filters)
- `POST /api/medicine` - Create medicine donation
- `GET /api/medicine/my-donations` - Get user's donations
- `PATCH /api/medicine/:id/status` - Update medicine status

### User Statistics
- `GET /api/user/stats` - Get user statistics

## 🗄️ Database Management

### Quick Commands
```bash
# Initialize database with sample data
./scripts/db-manager.sh init

# Verify database setup
./scripts/db-manager.sh verify

# Create backup
./scripts/db-manager.sh backup

# Reset database (WARNING: deletes all data)
./scripts/db-manager.sh reset
```

### Sample Login Credentials
- **Admin**: admin@medishare.com / admin123
- **Donor**: donor@example.com / admin123
- **NGO**: ngo@helpinghands.org / admin123

## 🔐 Authentication & Security

- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes for authenticated users
- Role-based access (Donor, NGO, Admin)
- Form validation and sanitization
- Rate limiting and security headers
- MongoDB indexes for performance

## 📱 Responsive Design

- Mobile-first approach
- Responsive breakpoints with Tailwind CSS
- Touch-friendly interface
- Progressive Web App capabilities

## 🌙 Theme Support

- Light and dark theme support
- System preference detection
- Persistent theme selection
- Smooth theme transitions

## 🧪 Development Guidelines

### Code Style
- TypeScript for type safety
- ESLint for code quality
- Consistent component structure
- Custom hooks for reusable logic

### Component Architecture
- Functional components with hooks
- Props interface definitions
- Proper component composition
- Separation of concerns

### State Management
- React Context for global state
- TanStack Query for server state
- Local state with useState/useReducer
- Custom hooks for complex logic

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- Shadcn for the amazing UI component library
- Radix UI for accessible primitives
- The React community for continuous innovation
- All contributors who help make this project better

---

**MediShare** - Connecting hearts, sharing health. 💊❤️