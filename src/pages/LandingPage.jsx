import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';

const LandingPage = () => {
    const navigate = useNavigate();

    useEffect(() => {
        // Parse token and user parameters from URL if redirected from Google OAuth
        const params = new URLSearchParams(window.location.search);
        const token = params.get('token');
        const userStr = params.get('user');

        if (token && userStr) {
            try {
                localStorage.setItem('token', token);
                localStorage.setItem('user', userStr);
                // Clean URL query parameters
                window.history.replaceState({}, document.title, window.location.pathname);
                navigate('/dashboard');
            } catch (error) {
                console.error('Error handling Google Auth parameters:', error);
            }
        }
    }, [navigate]);

    return (
        <PublicLayout>

            <div className='flex flex-col justify-center content-center bg-gray-300 rounded-md'>
                <Link to="/register" className='btn bg-primary p-2 min-w-sm m-10 rounded-md text-white text-center'>
                    Register
                </Link>
                <Link to="/login" className='btn bg-primary p-2 min-w-sm m-10 rounded-md text-white text-center'>
                    Login
                </Link>
                <a href="http://localhost:5000/auth/google" className='btn bg-primary p-2 min-w-sm m-10 rounded-md text-white text-center'>
                    Login with google
                </a>
            </div>

        </PublicLayout>
    );
};

export default LandingPage;