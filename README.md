# QuickNote - Collaborative Note-Taking Application

A full-stack MERN (MongoDB, Express, React, Node.js) application for creating, managing, and collaborating on notes with a beautiful, modern UI.

![QuickNote Banner](https://img.shields.io/badge/MERN-Stack-blue)
![License](https://img.shields.io/badge/license-ISC-green)

## 🌟 Features

- **User Authentication**: Secure JWT-based authentication with login and registration
- **Rich Text Editor**: Create and edit notes with rich text formatting using React Quill
- **Collaborative Notes**: Share notes with other users and collaborate in real-time
- **Avatar Management**: Upload and manage user profile avatars
- **Dashboard**: Interactive dashboard with statistics and quick actions
- **Search & Filter**: Search through your notes efficiently
- **Responsive Design**: Beautiful, modern UI with Tailwind CSS and glassmorphism effects
- **Note Categories**: Organize notes with color-coded cards
- **Shared Notes View**: See all notes that have been shared with you

## 🛠️ Tech Stack

### Backend
- **Node.js** & **Express.js** - Server framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **Bcrypt.js** - Password hashing
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing
- **Nodemon** - Development auto-restart

### Frontend
- **React 19.2.4** - UI library
- **React Router DOM 7.13.1** - Client-side routing
- **Tailwind CSS 3.4.19** - Utility-first CSS framework
- **React Quill New** - Rich text editor
- **Axios** - HTTP client
- **Context API** - State management

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** - Package manager (comes with Node.js)

## 🚀 Installation Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Note-Taker
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Edit .env file with your configuration (see Environment Variables section below)
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install
```

### 4. Start MongoDB

Make sure MongoDB is running on your machine:

```bash
# Windows (if MongoDB is installed as a service)
net start MongoDB

# macOS/Linux
mongod

# Or use MongoDB Compass GUI to start the service
```

## 🔐 Environment Variables

### Backend (.env)

Create a `.env` file in the `backend` directory with the following variables:

```env
# Server Configuration
PORT=5000

# Database
MONGO_URI=mongodb://localhost:27017/notetaker

# JWT Secret Key (use a strong, random string in production)
JWT_SECRET=your_jwt_secret_key_here
```

**Environment Variables Explained:**

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `PORT` | Port number for the backend server | 5000 | Yes |
| `MONGO_URI` | MongoDB connection string | mongodb://localhost:27017/notetaker | Yes |
| `JWT_SECRET` | Secret key for JWT token signing (use a strong random string) | - | Yes |

**⚠️ Security Note:** 
- Never commit your `.env` file to version control
- Use a strong, random string for `JWT_SECRET` in production
- For production, consider using environment-specific configurations

### Frontend

The frontend connects to the backend API at `http://localhost:5000` by default. This is configured in:
- `frontend/src/services/authService.js`
- `frontend/src/services/notesService.js`

If you need to change the API URL, update the base URL in these files.

## 🏃‍♂️ Running the Application

### Development Mode

You need to run both backend and frontend servers:

#### Terminal 1 - Backend Server

```bash
cd backend
npm run dev
# Server will start at http://localhost:5000
```

#### Terminal 2 - Frontend Server

```bash
cd frontend
npm start
# Application will open at http://localhost:3000
```

### Production Build

```bash
# Build frontend for production
cd frontend
npm run build

# Serve the production build using a static server or configure Express to serve it
```

## 📁 Project Structure

```
Note-Taker/
├── backend/
│   ├── config/
│   │   ├── db.js              # MongoDB connection
│   │   └── multer.js          # File upload configuration
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   ├── notesController.js # Notes CRUD operations
│   │   └── avatarController.js # Avatar management
│   ├── middleware/
│   │   └── auth.js            # JWT authentication middleware
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── Note.js            # Note schema
│   ├── routes/
│   │   ├── authRoutes.js      # Auth endpoints
│   │   └── notesRoutes.js     # Notes endpoints
│   ├── uploads/
│   │   └── avatars/           # User avatar uploads
│   ├── .env.example           # Environment variables template
│   ├── server.js              # Express server entry point
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   ├── logo.jpg           # Application logo
│   │   ├── flat-lay-clean-office-desk.jpg # Background image
│   │   └── default-avatar.png # Default user avatar
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.js      # Navigation component
│   │   ├── context/
│   │   │   └── AuthContext.js # Authentication context
│   │   ├── pages/
│   │   │   ├── Login.js       # Login page
│   │   │   ├── Register.js    # Registration page
│   │   │   ├── Dashboard.js   # Main dashboard
│   │   │   ├── Notes.js       # All notes view
│   │   │   ├── NoteEditor.js  # Create/edit notes
│   │   │   ├── SharedWithMe.js # Shared notes view
│   │   │   └── Profile.js     # User profile
│   │   ├── services/
│   │   │   ├── authService.js # Auth API calls
│   │   │   └── notesService.js # Notes API calls
│   │   ├── utils/
│   │   │   └── dateUtils.js   # Date formatting utilities
│   │   ├── App.js             # Main app component
│   │   ├── index.js           # React entry point
│   │   └── index.css          # Global styles
│   ├── tailwind.config.js     # Tailwind configuration
│   └── package.json
│
└── README.md
```

## 🔌 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |
| POST | `/api/auth/avatar` | Upload/update avatar | Yes |
| DELETE | `/api/auth/avatar` | Delete avatar | Yes |

### Notes Routes (`/api/notes`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/notes` | Get all user notes | Yes |
| GET | `/api/notes/:id` | Get single note | Yes |
| POST | `/api/notes` | Create new note | Yes |
| PUT | `/api/notes/:id` | Update note | Yes |
| DELETE | `/api/notes/:id` | Delete note | Yes |
| POST | `/api/notes/:id/collaborators` | Add collaborator | Yes |
| DELETE | `/api/notes/:id/collaborators/:userId` | Remove collaborator | Yes |

## 🎨 Design Features

- **Modern UI**: Clean, professional interface with soft pastel colors
- **Glassmorphism**: Transparent glass effect on login/register pages
- **Unified Color Scheme**: Cyan/turquoise background (#A8DADC) throughout
- **Responsive**: Mobile-first design that works on all devices
- **Rich Text**: Full-featured text editor with formatting options
- **Visual Feedback**: Smooth transitions and hover effects

## 👥 Usage

1. **Register**: Create a new account on the registration page
2. **Login**: Sign in with your credentials
3. **Dashboard**: View your statistics and quick actions
4. **Create Notes**: Click "Create New Note" to start writing
5. **Collaborate**: Add collaborators by email to share notes
6. **Profile**: Manage your profile and upload an avatar
7. **Search**: Use the search bar to find specific notes

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Created with ❤️ for collaborative note-taking

## 🐛 Known Issues

None at the moment. Please report any bugs in the issues section.

## 📞 Support

For support, please open an issue in the GitHub repository.

---

**Happy Note Taking! 📝✨**