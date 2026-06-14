# CleanStreet - Urban Issue Reporting Platform

A full-stack MERN application for citizens to report and track urban infrastructure issues.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (v4.4+)

### Installation & Running

#### 1. Clone Repository
```bash
git clone https://github.com/springboardmentor211/CleanStreet_Team2.git
cd CleanStreet_Team2
```

#### 2. Backend Setup
```bash
cd backend

# Create .env file
cp .env.example .env
# Edit .env and add your MongoDB URI and JWT_SECRET

# Install dependencies
npm install

# Start backend server
npm start
```
**Backend runs on:** http://localhost:5000

#### 3. Frontend Setup
Open a new terminal:
```bash
cd frontend

# Install dependencies
npm install

# Start frontend
npm start
```
**Frontend runs on:** http://localhost:3000

## 📋 Environment Variables

Create `backend/.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/cleanstreet
PORT=5000
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

**Generate JWT_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## 🛠️ Tech Stack

- **Backend:** Node.js, Express, MongoDB, JWT
- **Frontend:** React, React Router, Axios

## 📁 Project Structure

```
project/
├── backend/          # Node.js + Express API
│   ├── models/      # Database schemas
│   ├── routes/      # API endpoints
│   └── server.js    # Entry point
└── frontend/        # React Application
    └── src/         # Components & services
```

## 🎯 Features

- User authentication (Register/Login)
- Report urban issues
- Track complaint status
- Dashboard with statistics
- User profile management

---

**Made with ❤️ for cleaner cities**
