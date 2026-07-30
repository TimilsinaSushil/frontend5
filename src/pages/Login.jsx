import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import PublicLayout from '../layouts/PublicLayout';
const API_URL = import.meta.env.VITE_API_URL;

export default function LoginPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');

    const login = async (formData) => {
        try {
            setError('');
            const response = await axios.post(`${API_URL}/auth/login`, formData);
            console.log('LoggedIn successfully:', response.data);
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
            }
            if (response.data.user) {
                localStorage.setItem('user', JSON.stringify(response.data.user));
            }
            navigate('/dashboard');
        } catch (error) {
            console.error('Error logging in:', error);
            setError(error.response?.data?.message || 'Invalid credentials. Please try again.');
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        await login(formData);
        setFormData({ email: '', password: '' });
        setError('');
    };

    return (
        <PublicLayout>

            <fieldset className="w-full max-w-sm rounded-xl border border-stone-600 bg-stone-500 p-6 shadow-md">

                <legend className="px-2 text-xl font-bold text-black">
                    Login
                </legend>

                <form onSubmit={handleLogin}>
                    {error && (
                        <div className="mb-4 text-xs font-semibold text-red-700 bg-red-100 border border-red-300 p-2.5 rounded-md text-center">
                            {error}
                        </div>
                    )}

                    <div className="flex flex-col gap-4 mt-2">

                        {/* Email Field Group */}
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-stone-700">Email</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                name="email"
                                required
                                placeholder="Enter your email"
                                className="w-full rounded-md border border-stone-600 bg-stone-200 px-3 py-2 text-black placeholder-stone-400 focus:border-primary focus:outline-none"
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-stone-700">Password</label>
                            <input
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                name="password"
                                required
                                placeholder="Enter your password"
                                className="w-full rounded-md border border-stone-600 bg-stone-200 px-3 py-2 text-black placeholder-stone-400 focus:border-primary focus:outline-none"
                            />
                        </div>

                        <button type='submit' className="mt-2 w-full bg-primary hover:bg-secondary text-white font-semibold py-2 rounded-md transition-colors cursor-pointer">
                            Login
                        </button>

                    </div>
                </form>
            </fieldset>

        </PublicLayout>
    );
}