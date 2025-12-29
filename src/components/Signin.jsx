import React, { useState } from 'react'
import { Form, Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { FaEye, FaEyeSlash } from "react-icons/fa"; // Added icons
import axios from 'axios';
import Input from './input';
import { useAuth } from '../contexts/Authcontext';

function Login() {
    const navigate = useNavigate();
    const { refreshAuth } = useAuth();
    const [error, setError] = useState('');
    const { register, handleSubmit } = useForm();
    const [message, setmessage] = useState('')
    const [showPassword, setShowPassword] = useState(false); // State for toggle

    const login = async (data) => {
        try {
            const response = await axios.post("https://skillsphere-backend-9v1t.onrender.com/user/login", data, {
                withCredentials: true
            })
            console.log(response.data)
            setmessage(response.data)
            await refreshAuth(); // 👈 refresh navbar state
            navigate("/");
        } catch (error) {
            console.log(error.response.data)
            setError(error.response.data)
        }
    }

    return (
        <div className=" flex items-center justify-center bg-transparent px-4">
            <div className="w-full max-w-md">
                {/* Modern Card Container */}
                <div className="bg-white/80 dark:bg-gray-900 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl p-8 transition-all duration-300">
                    
                    {/* Header Section */}
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                            Student Sign In
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
                            Enter your credentials to access your dashboard
                        </p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 p-3 bg-red-500/10 border border-red-500/50 rounded-lg">
                            <p className="text-red-500 text-center text-sm font-medium">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit(login)} className="space-y-6">
                        <div className="space-y-4">
                            <Input
                                label="Email Address"
                                type="email"
                                placeholder="student@university.com"
                                className="w-full dark:bg-gray-800 dark:border-gray-700"
                                {...register('email', {
                                    required: true,
                                    validate: (value) => /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(value) || 'Invalid email format'
                                })}
                            />
                            
                            {/* Password Field with Toggle Icon */}
                            <div className="relative">
                                <Input
                                    label="Password"
                                    type={showPassword ? "text" : "password"} // Dynamic type
                                    placeholder="••••••••"
                                    className="w-full dark:bg-gray-800 dark:border-gray-700 pr-12" // Added right padding
                                    {...register('password', { required: true })}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 bottom-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                                </button>
                            </div>
                        </div>

                        {/* Sign Up Link */}
                        {!message && (
                            <div className="flex justify-center text-sm">
                                <span className="text-gray-600 dark:text-gray-400">
                                    Don't have an account?{' '}
                                    <Link 
                                        to="/signup" 
                                        className="font-semibold text-teal-600 dark:text-teal-400 hover:text-teal-500 hover:underline transition-colors"
                                    >
                                        Sign Up
                                    </Link>
                                </span>
                            </div>
                        )}

                        {/* Success Message */}
                        {message && (
                            <p className="text-green-500 text-center font-medium animate-pulse">
                                {message}
                            </p>
                        )}

                        {/* Modern Button */}
                        <button 
                            type="submit"
                            className="w-full h-12 flex items-center justify-center rounded-xl font-bold transition-all duration-200 
                                     bg-gray-900 text-white hover:bg-black 
                                     dark:bg-gray-100 dark:text-black dark:hover:bg-white
                                     shadow-lg active:scale-[0.98]"
                        >
                            Log In
                        </button>
                    </form>
                </div>

                <p className="text-center mt-8 text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                    Secure Student Authentication
                </p>
            </div>
        </div>
    )
}

export default Login