import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
    const { isAuthenticated } = useAuth();

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="max-w-4xl mx-auto text-center animate-fade-in">


                <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
                    Secure Authentication
                </h1>

                <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto">
                    Welcome to our authentication system.
                </p>



                {!isAuthenticated ? (
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link to="/signup" className="btn btn-primary min-w-[200px]">
                            Get Started
                        </Link>
                        <Link to="/signin" className="btn btn-secondary min-w-[200px]">
                            Sign In
                        </Link>
                    </div>
                ) : (
                    <div>
                        <Link to="/app" className="btn btn-primary min-w-[200px]">
                            Go to Application
                        </Link>
                    </div>
                )}


            </div>
        </div>
    );
};

export default Home;
