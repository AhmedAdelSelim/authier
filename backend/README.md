# Authentication API - Backend

Production-ready authentication API built with NestJS, MongoDB, and JWT.

## Features

- ✅ User registration with validation
- ✅ User authentication with JWT
- ✅ Password hashing with bcrypt
- ✅ Protected endpoints with JWT guards
- ✅ Comprehensive input validation
- ✅ Request/response logging
- ✅ Global error handling
- ✅ API documentation with Swagger
- ✅ MongoDB integration with Mongoose
- ✅ Environment-based configuration

## Tech Stack

- **Framework**: NestJS
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: class-validator, class-transformer
- **Documentation**: Swagger/OpenAPI
- **Security**: bcrypt password hashing, CORS

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update .env with your MongoDB URI and JWT secret
```

## Environment Variables

Create a `.env` file in the backend directory:

```env
MONGODB_URI=mongodb://localhost:27017/auth-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
PORT=3000
NODE_ENV=development
```

## Running the Application

### Development Mode

```bash
npm run start:dev
```

### Production Mode

```bash
npm run build
npm run start:prod
```

## API Endpoints

### Authentication

#### Sign Up
- **POST** `/auth/signup`
- **Body**:
  ```json
  {
    "email": "user@example.com",
    "name": "John Doe",
    "password": "MyP@ssw0rd"
  }
  ```
- **Validation**:
  - Email: Valid email format
  - Name: Minimum 3 characters
  - Password: Minimum 8 characters, must contain letter, number, and special character

#### Sign In
- **POST** `/auth/signin`
- **Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "MyP@ssw0rd"
  }
  ```
- **Response**:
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

#### Get Profile (Protected)
- **GET** `/auth/profile`
- **Headers**: `Authorization: Bearer <token>`
- **Response**:
  ```json
  {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-04T19:56:11.000Z"
  }
  ```

## API Documentation

Access the Swagger documentation at:
```
http://localhost:3000/api
```

The Swagger UI provides:
- Interactive API testing
- Request/response schemas
- Authentication testing with Bearer tokens

## Database Schema

### User Model

```typescript
{
  email: string;      // Unique, lowercase, validated
  name: string;       // Minimum 3 characters
  password: string;   // Hashed with bcrypt
  createdAt: Date;    // Auto-generated
  updatedAt: Date;    // Auto-generated
}
```

## Security Features

1. **Password Hashing**: Passwords are hashed using bcrypt with salt rounds of 10
2. **JWT Authentication**: Secure token-based authentication
3. **Input Validation**: All inputs are validated using class-validator
4. **CORS Protection**: Configured for specific frontend origins
5. **Error Sanitization**: Sensitive information is not exposed in error messages
6. **SQL Injection Prevention**: MongoDB with Mongoose provides built-in protection

## Logging

The application includes comprehensive logging:
- HTTP request logging (method, URL, status, timing)
- Authentication events (sign up, sign in attempts)
- Error logging with stack traces
- User agent and IP tracking

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Project Structure

```
backend/
├── src/
│   ├── auth/                 # Authentication module
│   │   ├── dto/              # Data transfer objects
│   │   ├── guards/           # JWT auth guard
│   │   ├── strategies/       # JWT strategy
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
│   ├── users/                # Users module
│   │   ├── schemas/          # Mongoose schemas
│   │   ├── users.service.ts
│   │   └── users.module.ts
│   ├── common/               # Shared resources
│   │   ├── filters/          # Exception filters
│   │   └── interceptors/     # Request interceptors
│   ├── app.module.ts         # Main application module
│   └── main.ts               # Application entry point
├── .env                      # Environment variables
├── .env.example              # Environment template
└── package.json
```

## Common Issues

### MongoDB Connection Failed
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- For local MongoDB: `mongodb://localhost:27017/auth-app`
- For MongoDB Atlas: Use the connection string from your cluster

### JWT Verification Failed
- Ensure JWT_SECRET is set in .env
- Token may have expired (default: 7 days)
- Check Authorization header format: `Bearer <token>`

## Production Deployment

1. Set strong JWT_SECRET
2. Use production MongoDB instance (MongoDB Atlas recommended)
3. Enable HTTPS
4. Set NODE_ENV=production
5. Configure proper CORS origins
6. Enable rate limiting (recommended)
7. Set up monitoring and logging

## License

MIT
