import React, { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import HybridNavbar from '../HamNav'
import { BookOpen, UserCircle, GraduationCap } from 'lucide-react';
import Footer from '../Footer';

function SignInSelector() {
  const [mode, setmode] = useState("")
  const [role, setRole] = useState('');

  return (
    /* Changed min-h-screen to flex flex-col to handle footer placement */
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-500 overflow-x-hidden">
      
      {/* Background Decorative Glow */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full blur-[120px] opacity-10 pointer-events-none transition-colors duration-700 ${role === 'teacher' ? 'bg-purple-600' : 'bg-teal-500'}`}></div>

      <div className="relative z-20 flex justify-center pt-6 px-4">
        <HybridNavbar />
      </div>

      {/* Main content wrapper - flex-grow ensures this takes up space, pushing footer down */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center pt-20 pb-24 px-4">
        
        {/* Header Section */}
        <div className="text-center mb-10 space-y-2">
          <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
            Sign In  
          </h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">
            Choose your account type to continue your journey
          </p>
        </div>

        {/* ROLE SELECTOR SWITCH */}
        <div className="flex justify-center mb-12">
          <div className="bg-white/80 dark:bg-gray-800/50 backdrop-blur-xl border border-gray-200 dark:border-gray-700 p-1.5 rounded-[22px] flex gap-1 shadow-2xl">
            <Link 
              onClick={() => { setmode("student") }} 
              to="student"
              className="no-underline"
            >
              <button
                onClick={() => setRole('student')}
                className={`flex items-center px-10 py-3 rounded-2xl transition-all duration-300 font-bold text-sm uppercase tracking-widest ${
                  role === 'student' 
                  ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' 
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <GraduationCap className="w-5 h-5 mr-2" /> Student
              </button>
            </Link>

            <Link 
              onClick={() => { setmode("teacher") }} 
              to="teacher"
              className="no-underline"
            >
              <button
                onClick={() => setRole('teacher')}
                className={`flex items-center px-10 py-3 rounded-2xl transition-all duration-300 font-bold text-sm uppercase tracking-widest ${
                  role === 'teacher' 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' 
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <BookOpen className="w-5 h-5 mr-2" /> Teacher
              </button>
            </Link>
          </div>
        </div>

        {/* Outlet Container */}
        <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Outlet />
        </div>
      </main>

      {/* Footer is now part of the flex flow, staying at the bottom */}
      <Footer />
      
      {/* Decorative bar - changed from fixed to absolute within the parent if needed, 
          but usually, a sticky or relative gradient bar looks better with Footers. */}
      <div className="w-full h-1 bg-gradient-to-r from-teal-500 via-blue-500 to-purple-600 opacity-50"></div>
    </div>
  );
}

export default SignInSelector;