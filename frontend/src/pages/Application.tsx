import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Application = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="bg-white shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg">
                                <svg
                                    className="w-6 h-6 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                    />
                                </svg>
                            </div>
                            <h1 className="text-xl font-bold gradient-text">Auth App</h1>
                        </div>
                        <button onClick={handleLogout} className="btn btn-secondary">
                            <svg
                                className="w-5 h-5 mr-2 inline"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                />
                            </svg>
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="animate-fade-in">
                    {/* Welcome Section */}
                    <div className="card mb-8">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-gradient-to-br from-green-400 to-blue-500 rounded-full">
                                <svg
                                    className="w-8 h-8 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                                    />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                                    Welcome to the application.
                                </h2>
                                <p className="text-lg text-gray-600">
                                    You have successfully authenticated and can access protected content.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* User Info Section */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="card hover:shadow-2xl transition-all duration-300">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                <svg
                                    className="w-5 h-5 text-blue-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                    />
                                </svg>
                                User Information
                            </h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <span className="text-sm font-medium text-gray-600">Name:</span>
                                    <span className="text-sm font-semibold text-gray-800">{user?.name}</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <span className="text-sm font-medium text-gray-600">Email:</span>
                                    <span className="text-sm font-semibold text-gray-800">{user?.email}</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <span className="text-sm font-medium text-gray-600">User ID:</span>
                                    <span className="text-sm font-mono text-gray-800">{user?.id}</span>
                                </div>
                            </div>
                        </div>

                        <div className="card hover:shadow-2xl transition-all duration-300">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                <svg
                                    className="w-5 h-5 text-green-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                                Security Status
                            </h3>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                    <span className="text-sm font-medium text-green-700">Authenticated</span>
                                </div>
                                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                    <span className="text-sm font-medium text-green-700">JWT Token Active</span>
                                </div>
                                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                    <span className="text-sm font-medium text-green-700">Session Secure</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Features Section */}
                    <div className="mt-8">
                        <h3 className="text-2xl font-bold text-gray-800 mb-6">Available Features</h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="card hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                                <div className="text-4xl mb-4">🔐</div>
                                <h4 className="font-semibold text-gray-800 mb-2">Protected Route</h4>
                                <p className="text-sm text-gray-600">
                                    This page is only accessible to authenticated users
                                </p>
                            </div>

                            <div className="card hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                                <div className="text-4xl mb-4">🎯</div>
                                <h4 className="font-semibold text-gray-800 mb-2">JWT Authentication</h4>
                                <p className="text-sm text-gray-600">
                                    Secured with industry-standard JWT tokens
                                </p>
                            </div>

                            <div className="card hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                                <div className="text-4xl mb-4">⚡</div>
                                <h4 className="font-semibold text-gray-800 mb-2">Real-time Updates</h4>
                                <p className="text-sm text-gray-600">
                                    Instant synchronization with backend services
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Application;
