export interface User {
    id: string;
    email: string;
    name: string;
    createdAt?: string;
}

export interface AuthResponse {
    accessToken: string;
    user: User;
}

export interface SignUpData {
    email: string;
    name: string;
    password: string;
}

export interface SignInData {
    email: string;
    password: string;
}

export interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    signup: (email: string, name: string, password: string) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

export interface ApiError {
    statusCode: number;
    message: string | string[];
    path: string;
    timestamp: string;
}
