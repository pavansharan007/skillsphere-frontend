import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/Authcontext'
import { FaSearch, FaBookOpen } from 'react-icons/fa'

function CourseContents({}) {
    const [courses, setcourses] = useState([])
    const [searchTerm, setSearchTerm] = useState('') // Added for search functionality
    const navigate = useNavigate()
    const { loggedIn, user } = useAuth()

    useEffect(() => {
        const init = async () => {
            const response = await axios.get('https://skillsphere-backend-9v1t.onrender.com/user/getCourses', { withCredentials: true })
            setcourses(response.data)
            console.log(response.data)
        }
        init()
    }, [])

    const goTo = (name) => {
        navigate(`/allcourses/${encodeURIComponent(name)}`)
    }

    // Modern search filter logic
    const filteredCourses = courses.filter(course => 
        course.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    if (!loggedIn) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
                <div className="bg-white dark:bg-gray-900 p-10 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800">
                    <h1 className="text-6xl font-black text-teal-500 mb-4">404</h1>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Login Required</h2>
                    <p className="text-gray-500 dark:text-gray-400 mb-6">Please sign in to access our premium course catalog.</p>
                    <Link 
                        to="/login" 
                        className="px-8 py-3 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-xl transition-all inline-block shadow-lg shadow-teal-500/30"
                    >
                        Go to Login
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="p-6 sm:p-10 max-w-7xl mx-auto transition-all duration-500">
            {/* Header & Search Bar Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                        Explore Courses
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1 font-medium">
                        Welcome back, {user?.fullname || 'Student'}! What will you learn today?
                    </p>
                </div>

                {/* Modern Search Bar */}
                <div className="relative w-full md:w-80 group">
                    <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-teal-500 transition-colors" />
                    <input 
                        type="text" 
                        placeholder="Search courses..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all dark:text-white shadow-sm"
                    />
                </div>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredCourses.map((course) => (
                    <div 
                        key={course._id} 
                        className="group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border border-gray-100 dark:border-gray-800 hover:border-teal-500/50"
                        onClick={() => goTo(course.name)}
                    >
                        {/* Course Image */}
                        <div className="aspect-video w-full overflow-hidden bg-gray-200 dark:bg-gray-800">
                            <img
                                src={course.courseImage}
                                alt={course.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                        </div>

                        {/* Card Content */}
                        <div className="p-5">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="px-2 py-1 bg-teal-500/10 text-teal-600 dark:text-teal-400 text-[10px] font-bold uppercase tracking-wider rounded-md">
                                    Course
                                </span>
                            </div>
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-1 group-hover:text-teal-500 transition-colors">
                                {course.name}
                            </h2>
                            
                            <div className="mt-4 pt-4 border-t border-gray-50 dark:border-gray-800 flex items-center justify-between">
                                <span className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                                    <FaBookOpen className="text-teal-500" /> View Syllabus
                                </span>
                                <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-teal-500 group-hover:bg-teal-500 group-hover:text-white transition-all">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {filteredCourses.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-gray-500 dark:text-gray-400 text-lg">No courses found matching "{searchTerm}"</p>
                </div>
            )}
        </div>
    )
}

export default CourseContents