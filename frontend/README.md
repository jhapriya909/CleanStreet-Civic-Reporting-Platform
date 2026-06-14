# CleanStreet Frontend

This is the React frontend for the CleanStreet application.

## 📁 Structure
```
frontend/
├── src/
│   ├── components/      # React components
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── Dashboard.js
│   │   ├── Profile.js
│   │   ├── ComplaintForm.js
│   │   └── ComplaintList.js
│   ├── services/        # API service layer
│   │   └── api.js
│   ├── App.js          # Main app component
│   └── index.js        # Entry point
├── public/             # Static files
├── package.json        # Frontend dependencies
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Backend server running on `http://localhost:5000`

### Installation

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

```bash
npm start
```

Frontend will start on: **http://localhost:3000**

The browser will automatically open.

## 🎨 Features

### User Features
- **Authentication**: Login & Registration with JWT
- **Dashboard**: View complaint statistics and recent activity
- **Report Issues**: Submit new complaints with category, location, and description
- **View Complaints**: Browse all submitted complaints
- **Profile**: View and edit user profile information
- **Real-time Updates**: See latest complaint status

### Design
- Clean white theme with blue accents
- Responsive layout for mobile and desktop
- Professional UI matching modern design standards
- SVG icons for crisp visuals
- Smooth animations and transitions

## 🔌 API Integration

The frontend connects to the backend API at `http://localhost:5000/api`

### API Service (`src/services/api.js`)
- Axios-based HTTP client
- Automatic JWT token injection
- Centralized error handling
- Request/response interceptors

### Available API Methods:

```javascript
// Authentication
authAPI.register(userData)
authAPI.login(credentials)
authAPI.getMe()

// Complaints
complaintsAPI.getAll(params)
complaintsAPI.getUserComplaints()
complaintsAPI.getStats()
complaintsAPI.create(complaintData)
complaintsAPI.update(id, complaintData)
complaintsAPI.delete(id)
```

## 🧩 Main Components

### Authentication
- `Login.js` - User login with Remember Me
- `Register.js` - New user registration with validation

### Dashboard
- `Dashboard.js` - Overview with stats cards and recent activity
- Stats: Total Reports, Pending, In Progress, Resolved

### Complaints
- `ComplaintForm.js` - Report new issues
- `ComplaintList.js` - View all complaints with filters

### User Profile
- `Profile.js` - User information and account settings
- Avatar with initials
- Editable user details

## 🎨 Styling

Each component has its own CSS file:
- Modern design system
- Color scheme: `#f5f7fa` (background), `#3b82f6` (primary blue)
- Consistent spacing and typography
- Responsive breakpoints

## 🔧 Technologies Used

- **React** (v18.2.0) - UI library
- **React Router** (v6.20.0) - Routing
- **Axios** (v1.6.0) - HTTP client
- **CSS3** - Styling

## 📱 Responsive Design

Breakpoints:
- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process
taskkill /PID <PID> /F
```

### Cannot Connect to Backend
- Ensure backend is running on port 5000
- Check API_URL in `src/services/api.js`
- Verify CORS is enabled in backend

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📦 Build for Production

```bash
npm run build
```

Creates optimized production build in `build/` folder.

## 🌐 Environment Variables

Create `.env` file in frontend folder:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

Access in code:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
```
