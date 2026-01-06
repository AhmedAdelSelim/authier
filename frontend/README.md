# Authentication App - Frontend

Modern, production-ready authentication frontend built with React, TypeScript, and Tailwind CSS.

## Features

- ✅ Beautiful, responsive UI with Tailwind CSS
- ✅ Real-time form validation
- ✅ Password strength indicator
- ✅ React Router for navigation
- ✅ Protected routes with JWT authentication
- ✅ Context API for state management
- ✅ TypeScript for type safety
- ✅ Axios for API communication
- ✅ Modern animations and transitions

## Tech Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **State Management**: React Context API

## Prerequisites

- Node.js (v18 or higher)
- Backend API running on http://localhost:3000

## Installation

```bash
# Install dependencies
npm install
```

## Running the Application

### Development Mode

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/       # Reusable components
│   │   └── ProtectedRoute.tsx
│   ├── contexts/         # React contexts
│   │   └── AuthContext.tsx
│   ├── pages/            # Page components
│   │   ├── Home.tsx
│   │   ├── SignUp.tsx
│   │   ├── SignIn.tsx
│   │   └── Application.tsx
│   ├── services/         # API services
│   │   └── api.ts
│   ├── types/            # TypeScript types
│   │   └── types.ts
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── tailwind.config.js    # Tailwind configuration
├── vite.config.ts        # Vite configuration
└── package.json
```

## Features Details

### Sign Up Page
- Email validation (valid format)
- Name validation (minimum 3 characters)
- Password validation:
  - Minimum 8 characters
  - At least one letter
  - At least one number
  - At least one special character (@$!%*#?&)
- Real-time password strength indicator
- Error handling and display

### Sign In Page
- Email and password fields
- Form validation
- Error handling
- Success message on account creation

### Application Page (Protected)
- Displays user information
- Shows welcome message
- Logout functionality
- Only accessible to authenticated users

### Protected Routes
- Automatic redirect to sign in for unauthenticated users
- JWT token persistence in localStorage
- Loading states during authentication check

## Validation Rules

### Email
- Must be a valid email format
- Required field

### Name
- Minimum 3 characters
- Required field

### Password
- Minimum 8 characters
- Must contain at least one letter (A-Z, a-z)
- Must contain at least one number (0-9)
- Must contain at least one special character (@$!%*#?&)
- Required field

## State Management

The application uses React Context API for authentication state:

```typescript
interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, name: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}
```

## API Integration

The frontend communicates with the backend API at `http://localhost:3000`. API configuration is in `src/services/api.ts`:

- JWT tokens are automatically attached to requests
- Tokens are stored in localStorage
- Axios interceptors handle authentication

## Styling

The application uses Tailwind CSS with custom configurations:

- Custom color palette
- Animations (fade-in, slide-up, float)
- Reusable component classes
- Gradient text effects
- Glass morphism cards

## Environment Variables

No environment variables required for development. The API URL is configured in `src/services/api.ts`.

For production, update the `API_BASE_URL` in `src/services/api.ts`.

## Common Issues

### CORS Errors
- Ensure backend is running with CORS enabled for `http://localhost:5173`
- Check backend CORS configuration

### API Connection Failed
- Verify backend is running on `http://localhost:3000`
- Check network tab in browser DevTools

### TypeScript Errors
- Run `npm install` to ensure all type definitions are installed
- Check `tsconfig.json` for strict mode settings

## Production Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. The build output will be in the `dist/` directory

3. Update `API_BASE_URL` in `src/services/api.ts` to your production backend URL

4. Serve the `dist/` directory using:
   - Nginx
   - Apache
   - Vercel
   - Netlify
   - Any static hosting service

## License

MIT
