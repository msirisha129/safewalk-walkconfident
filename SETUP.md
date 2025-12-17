# SafeWalk Full-Stack Setup Guide

This guide will help you set up and run the complete SafeWalk application with both frontend and backend.

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Backend Setup

### 1. Install Dependencies

\`\`\`bash
cd backend
npm install
\`\`\`

### 2. Configure Environment Variables

Create a `.env` file in the backend directory:

\`\`\`env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/safewalk

# JWT
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRY=7d

# Server
PORT=5000
NODE_ENV=development

# CORS
FRONTEND_URL=http://localhost:3000
\`\`\`

### 3. Start MongoDB

Make sure MongoDB is running:

\`\`\`bash
# macOS with Homebrew
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
\`\`\`

### 4. Run Backend Server

\`\`\`bash
npm run dev
\`\`\`

The backend will be running on `http://localhost:5000`

## Frontend Setup

### 1. Install Dependencies

\`\`\`bash
cd frontend
npm install
\`\`\`

### 2. Configure Environment Variables

Create a `.env.local` file in the frontend directory:

\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:5000
\`\`\`

### 3. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

The frontend will be running on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login to account
- `GET /api/auth/me` - Get current user profile

### Safety Zones
- `GET /api/zones` - Get all zones
- `POST /api/zones/nearby` - Get zones near location
- `POST /api/zones/report` - Report an incident

### Routes
- `POST /api/routes` - Create new route
- `GET /api/routes` - Get user routes
- `PUT /api/routes/:id` - Update route

### Emergency
- `POST /api/emergency/contacts` - Add emergency contact
- `GET /api/emergency/contacts` - Get emergency contacts
- `POST /api/emergency/alert` - Send emergency alert

### Community
- `POST /api/community/reports` - Create report
- `GET /api/community/reports` - Get all reports
- `POST /api/community/reports/:id/upvote` - Upvote report

## Real-Time Features

The app uses Socket.io for real-time features:

- **Live Location Sharing** - Share location with trusted contacts
- **Incident Alerts** - Receive notifications about reported incidents
- **Community Updates** - Get real-time community report updates

## Testing the App

1. **Create Account**: Go to `/login` and sign up
2. **Find Safe Route**: Go to `/saferoute` and enter locations
3. **Share Location**: Click "Start Sharing Location" on the safe route page
4. **Report Incident**: Go to `/zones` and report an incident
5. **Add Emergency Contacts**: Go to `/emergency` and add contacts
6. **View Community Reports**: Go to `/community` to see user reports

## Deployment

### Backend (Heroku, Railway, or Render)

1. Set up MongoDB Atlas for production
2. Deploy backend with environment variables
3. Update `FRONTEND_URL` and `MONGODB_URI`

### Frontend (Vercel)

1. Connect GitHub repository
2. Set `NEXT_PUBLIC_API_URL` to production backend URL
3. Deploy

## Troubleshooting

### "Connection refused" error
- Make sure MongoDB is running
- Check if backend server is running on port 5000

### "Cannot POST /api/auth/login"
- Verify backend is running
- Check `NEXT_PUBLIC_API_URL` in frontend `.env.local`

### Socket.io not connecting
- Ensure both frontend and backend are using same protocol (http/https)
- Check CORS settings in backend

## Support

For issues, check the error logs and ensure:
- MongoDB is running and accessible
- Backend server is running on correct port
- Frontend can reach backend URL
- All environment variables are set correctly
