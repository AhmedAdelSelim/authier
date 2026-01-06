# Full-Stack Authentication Application

A production-ready authentication system with NestJS backend and React frontend, featuring secure JWT authentication, MongoDB database, and modern UI design.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [Security Features](#security-features)
- [Screenshots](#screenshots)
- [Deployment](#deployment)
- [License](#license)

## 🎯 Overview

This project implements a complete authentication module with industry-standard security practices, including:

- User registration with comprehensive validation
- Secure login with JWT tokens
- Protected routes and endpoints
- Password hashing with bcrypt
- API documentation with Swagger
- Request/response logging
- Modern, responsive UI

## ✨ Features

### Backend
- ✅ NestJS framework with TypeScript
- ✅ MongoDB with Mongoose ODM
- ✅ JWT authentication
- ✅ Password hashing (bcrypt)
- ✅ Input validation with class-validator
- ✅ API documentation (Swagger/OpenAPI)
- ✅ Request logging and error handling
- ✅ CORS configuration
- ✅ Protected endpoints with guards

### Frontend
- ✅ React 18 with TypeScript
- ✅ Tailwind CSS for styling
- ✅ React Router for navigation
- ✅ Protected routes
- ✅ Real-time form validation
- ✅ Password strength indicator
- ✅ Context API for state management
- ✅ Beautiful, responsive UI
- ✅ Loading and error states

## 🛠 Tech Stack

### Backend
- **Framework**: NestJS
- **Database**: MongoDB
- **ORM**: Mongoose
- **Authentication**: JWT (passport-jwt)
- **Validation**: class-validator, class-transformer
- **Documentation**: Swagger/OpenAPI
- **Password Hashing**: bcrypt

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **State Management**: React Context API

## 📁 Project Structure

```
.
├── backend/                # NestJS backend
│   ├── src/
│   │   ├── auth/          # Authentication module
│   │   ├── users/         # Users module
│   │   ├── common/        # Shared resources
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── frontend/              # React frontend
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── contexts/     # React contexts
│   │   ├── pages/        # Page components
│   │   ├── services/     # API services
│   │   ├── types/        # TypeScript types
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── tailwind.config.js
│   ├── package.json
│   └── README.md
│
└── README.md             # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### 1. Clone the Repository

```bash
git clone <repository-url>
cd auth-app
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update .env with your configuration:
# - MONGODB_URI: Your MongoDB connection string
# - JWT_SECRET: A secure random string
# - PORT: 3000 (default)

# Start MongoDB (if running locally)
# mongod

# Run the backend
npm run start:dev
```

The backend will be available at `http://localhost:3000`

API Documentation: `http://localhost:3000/api`

### 3. Frontend Setup

```bash
# Open a new terminal
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Run the frontend
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 📚 API Documentation

### Endpoints

#### POST /auth/signup
Register a new user

**Request Body:**
```json
{
  "email": "user@example.com",
  "name": "John Doe",
  "password": "MyP@ssw0rd"
}
```

**Validation:**
- Email: Valid email format
- Name: Minimum 3 characters
- Password: Min 8 chars, must contain letter, number, and special character

#### POST /auth/signin
Authenticate a user

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "MyP@ssw0rd"
}
```

**Response:**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

#### GET /auth/profile (Protected)
Get current user profile

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:**
```json
{
  "id": "507f1f77bcf86cd799439011",
  "email": "user@example.com",
  "name": "John Doe",
  "createdAt": "2024-01-04T19:56:11.000Z"
}
```

### Interactive API Documentation

Access the Swagger UI at `http://localhost:3000/api` for:
- Interactive API testing
- Complete request/response schemas
- Authentication testing with Bearer tokens

## 🔒 Security Features

1. **Password Security**
   - Passwords hashed using bcrypt with salt rounds of 10
   - Never stored or transmitted in plain text

2. **JWT Authentication**
   - Secure token-based authentication
   - Tokens expire after 7 days (configurable)
   - Stored securely in localStorage on frontend

3. **Input Validation**
   - Server-side validation with class-validator
   - Client-side validation for better UX
   - Protection against common injection attacks

4. **CORS Protection**
   - Configured for specific origins
   - Prevents unauthorized cross-origin requests

5. **Error Handling**
   - Sensitive information not exposed in error messages
   - Comprehensive logging for debugging

6. **MongoDB Security**
   - Mongoose provides built-in protection against injection
   - Proper indexing for performance

## 🎨 User Interface

The application features a modern, beautiful UI with:

- **Gradient backgrounds** and **glassmorphism effects**
- **Smooth animations** (fade-in, slide-up, hover effects)
- **Responsive design** for all screen sizes
- **Real-time validation feedback**
- **Password strength indicator**
- **Loading states** and **error handling**
- **Accessible components** with proper ARIA labels

## 🧪 Testing

### Backend Testing

```bash
cd backend
npm run test        # Unit tests
npm run test:e2e    # End-to-end tests
npm run test:cov    # Coverage report
```

### Frontend Testing

```bash
cd frontend
npm run test
```

### Manual Testing Workflow

1. **Sign Up Flow**
   - Navigate to /signup
   - Fill in email, name, and password
   - Verify validation messages
   - Submit form
   - Verify redirect to sign in

2. **Sign In Flow**
   - Navigate to /signin
   - Enter credentials
   - Verify successful login
   - Check redirect to /app

3. **Protected Route**
   - Try accessing /app without authentication
   - Verify redirect to /signin
   - Log in and access /app
   - Verify user information displayed

4. **Logout**
   - Click logout button
   - Verify redirect to home
   - Try accessing /app again
   - Verify redirect to /signin

## 🚀 Deployment

### Backend Deployment

1. Choose a hosting platform (Heroku, AWS, DigitalOcean, etc.)
2. Set environment variables:
   - `MONGODB_URI`: Production MongoDB connection string
   - `JWT_SECRET`: Secure random string
   - `NODE_ENV`: production
   - `PORT`: As required by hosting platform

3. Build and deploy:
   ```bash
   npm run build
   npm run start:prod
   ```

### Frontend Deployment

1. Update API URL in `frontend/src/services/api.ts`
2. Build the application:
   ```bash
   npm run build
   ```
3. Deploy the `dist/` folder to:
   - Vercel
   - Netlify
   - AWS S3 + CloudFront
   - GitHub Pages
   - Any static hosting service

### Recommended Hosting

- **Backend**: Heroku, AWS Elastic Beanstalk, DigitalOcean App Platform
- **Database**: MongoDB Atlas
- **Frontend**: Vercel, Netlify

## 📝 Environment Variables

### Backend (.env)

```env
MONGODB_URI=mongodb://localhost:27017/auth-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
PORT=3000
NODE_ENV=development
```

### Frontend

No environment variables required. Update `API_BASE_URL` in `src/services/api.ts` for production.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Built with ❤️ for demonstrating production-ready authentication practices.

## 🙏 Acknowledgments

- NestJS documentation
- React documentation
- MongoDB documentation
- Tailwind CSS
- JWT.io

---

For detailed backend documentation, see [backend/README.md](backend/README.md)

For detailed frontend documentation, see [frontend/README.md](frontend/README.md)
