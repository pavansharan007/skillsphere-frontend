import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash } from "react-icons/fa"; // Added icons
import axios from 'axios';
import Input from '../input';
import { useAuth } from '../../contexts/Authcontext';

function TeacherLogin() {
    const { teacherLoggedIn, refreshTeacherState } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const { register, handleSubmit } = useForm();
    const [message, setmessage] = useState('');
    const [showPassword, setShowPassword] = useState(false); // New state for toggle

    const login = async (data) => {
        try {
            const response = await axios.post("https://skillsphere-backend-9v1t.onrender.com/teacher/teacherlogin", data, {
                withCredentials: true
            });
            console.log(response.data);
            await refreshTeacherState(); // 👈 refresh navbar state
            setmessage(response.data);
            navigate("/");
        } catch (error) {
            console.log(error.response.data);
            setError(error.response.data);
        }
    };

    return (
        <div className=" flex items-center justify-center px-4 transition-colors duration-300">
            <div className="w-full max-w-md">
                {/* Main Card */}
                <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-xl overflow-hidden p-8">
                    
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            Teacher Sign In
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400">
                            Welcome back! Please enter your details.
                        </p>
                    </div>

                    {/* Error Alert */}
                    {error && (
                        <div className="mb-6 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                            <p className="text-sm text-red-600 dark:text-red-400 text-center font-medium">
                                {error}
                            </p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit(login)} className="space-y-5">
                        <div className="space-y-4">
                            <div>
                                <Input
                                    label="Email"
                                    type="email"
                                    placeholder="name@institution.edu"
                                    className="w-full transition-all duration-200 focus:ring-2 focus:ring-teal-500"
                                    {...register('email', {
                                        required: true,
                                        validate: (value) =>
                                            /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(value) ||
                                            'Invalid email format'
                                    })}
                                />
                            </div>

                            {/* Password Field Container */}
                            <div className="relative">
                                <Input
                                    label="Password"
                                    type={showPassword ? "text" : "password"} // Dynamic type toggle
                                    placeholder="••••••••"
                                    className="w-full transition-all duration-200 focus:ring-2 focus:ring-teal-500 pr-12"
                                    {...register('password', { required: true })}
                                />
                                {/* Toggle Button */}
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 bottom-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                                >
                                    {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                                </button>
                            </div>
                        </div>

                        {/* Sign Up Link logic */}
                        {!message && (
                            <div className="text-center text-sm">
                                <span className="text-gray-600 dark:text-gray-400">Don't have an account? </span>
                                <Link
                                    to="/teachersignup"
                                    className="font-semibold text-teal-600 dark:text-teal-400 hover:text-teal-500 transition-colors underline decoration-2 underline-offset-4"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}

                        {message && (
                            <p className="text-center text-green-600 dark:text-green-400 font-medium animate-pulse">
                                {message}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="w-full py-3 px-4 bg-gray-900 hover:bg-gray-800 dark:bg-gray-100 dark:hover:bg-white text-white dark:text-black font-semibold rounded-xl transition-all duration-200 transform active:scale-[0.98] shadow-lg shadow-gray-200 dark:shadow-none"
                        >
                            Log In
                        </button>
                    </form>
                </div>
                
                {/* Footer text */}
                <p className="mt-8 text-center text-xs text-gray-400 dark:text-gray-600 uppercase tracking-widest">
                    Teacher Portal 
                </p>
            </div>
        </div>
    );
}

export default TeacherLogin;