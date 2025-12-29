import React, { useEffect, useState } from 'react'
import TeacherSignup from '../teacher/SignUp'
import Signup from '../signup'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import HybridNavbar from '../HamNav'
import { BookOpen, UserCircle, GraduationCap, Sparkles } from 'lucide-react';
import Footer from '../Footer'

export default function SignUpSelector() {
  const [mode, setmode] = useState("")
  const [role, setRole] = useState('');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-500 overflow-hidden">
      {/* Dynamic Mesh Gradients for Signup Energy */}
      <div className={`absolute top-0 right-0 w-[400px] h-[400px] rounded-full blur-[100px] opacity-10 pointer-events-none transition-colors duration-1000 ${role === 'teacher' ? 'bg-indigo-600' : 'bg-teal-400'}`}></div>
      <div className={`absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[100px] opacity-10 pointer-events-none transition-colors duration-1000 ${role === 'teacher' ? 'bg-purple-600' : 'bg-blue-500'}`}></div>

      <div className="relative z-20 flex justify-center pt-6 px-4">
        <HybridNavbar />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center pt-16 pb-12 px-4">
        {/* Header Section */}
        <div className="text-center mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 mb-2">
            <Sparkles size={14} className="text-amber-600 dark:text-amber-400" />
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-700 dark:text-amber-400">
              Start Your Journey
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
            Join the <span className="italic">Sphere</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium max-w-sm mx-auto">
            Choose how you want to interact with Skill Sphere to set up your profile.
          </p>
        </div>

        {/* ROLE SELECTOR SWITCH */}
        <div className="flex justify-center mb-10">
          <div className="bg-white/70 dark:bg-gray-900/40 backdrop-blur-2xl border border-gray-200 dark:border-gray-800 p-1.5 rounded-[24px] flex gap-2 shadow-2xl">
            <Link 
              onClick={() => { setmode("student") }} 
              to="student"
              className="no-underline"
            >
              <button
                onClick={() => setRole('student')}
                className={`flex items-center px-8 py-3.5 rounded-2xl transition-all duration-500 font-black text-xs uppercase tracking-widest ${
                  role === 'student' 
                  ? 'bg-teal-500 text-white shadow-xl shadow-teal-500/40 translate-y-[-2px]' 
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <UserCircle className="w-5 h-5 mr-2" /> Student
              </button>
            </Link>

            <Link 
              onClick={() => { setmode("teacher") }} 
              to="teacher"
              className="no-underline"
            >
              <button
                onClick={() => setRole('teacher')}
                className={`flex items-center px-8 py-3.5 rounded-2xl transition-all duration-500 font-black text-xs uppercase tracking-widest ${
                  role === 'teacher' 
                  ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/40 translate-y-[-2px]' 
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <BookOpen className="w-5 h-5 mr-2" /> Teacher
              </button>
            </Link>
          </div>
        </div>

        {/* Form Container */}
        <div className="w-full max-w-md bg-white/40 dark:bg-transparent rounded-3xl transition-all">
          <Outlet />
        </div>
      </div>
      <Footer />
      {/* Subtle Bottom Accent */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 via-blue-500 to-purple-600 opacity-50"></div>
    </div>
  );
}