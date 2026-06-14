# CleanStreet Backend

This is the backend server for the CleanStreet application.

## 📁 Structure
```
backend/
├── models/          # Database models (User, Complaint, etc.)
├── routes/          # API routes (auth, complaints, users, etc.)
├── middleware/      # Authentication and authorization middleware
├── server.js        # Main server entry point
├── .env            # Environment variables
└── package.json    # Backend dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher) running on `mongodb://localhost:27017`

### Installation

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (if not exists):
```env
MONGODB_URI=mongodb://localhost:27017/cleanstreet
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### Running the Server

```bash
npm start
```

Server will start on: **http://localhost:5000**

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

#### Complaints
- `GET /api/complaints` - Get all complaints
- `GET /api/complaints/user` - Get user's complaints (Protected)
- `GET /api/complaints/stats/overview` - Get complaint statistics (Protected)
- `POST /api/complaints` - Create new complaint (Protected)
- `PUT /api/complaints/:id` - Update complaint (Protected)
- `DELETE /api/complaints/:id` - Delete complaint (Protected)

#### Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## 🗄️ Database

Database Name: **cleanstreet**

### Collections:
- `users` - User accounts
- `complaints` - Issue reports
- `adminlogs` - Admin activity logs

### View Database

Run the database viewer script:
```bash
node view-database.js
```

## 🔧 Technologies Used

- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/cleanstreet` |
| `PORT` | Server port | `5000` |
| `JWT_SECRET` | Secret key for JWT tokens | - |
| `NODE_ENV` | Environment mode | `development` |

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process
taskkill /PID <PID> /F
```

### MongoDB Connection Error
- Ensure MongoDB service is running
- Check connection string in `.env`
- Verify MongoDB is listening on port 27017
