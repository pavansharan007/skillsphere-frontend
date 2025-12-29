import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

function YourCourses() {
    const [courses, setcourses] = useState([])
    const [mesaage, setmessage] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        const fetch = async () => {
            const response = await axios.get("https://skillsphere-backend-9v1t.onrender.com/teacher/yourcourses", { withCredentials: true })
            console.log(response)
            setcourses(response.data.PublishedCourses)
            setmessage(response.data.message)
        }
        fetch()
    }, [])

    const goto = (enrollmentId) => {
        navigate(`/yourcourse/${encodeURIComponent(enrollmentId)}`)
    }

    return (
        <div className="min-h-screen bg-transparent p-6 sm:p-10">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
                <div>
                    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                        Your Courses
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Manage and view your published educational content.
                    </p>
                </div>
                <Link 
                    to="/addcourse" 
                    className="inline-flex items-center justify-center px-5 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-black font-semibold rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg"
                >
                    + Add New Course
                </Link>
            </div>

            {/* Empty State */}
            {!courses || courses.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl">
                    <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-full mb-4">
                        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                    </div>
                    <p className="text-xl font-medium text-gray-600 dark:text-gray-400">No courses yet</p>
                    <p className="text-gray-500 mb-4 text-center">Start posting courses to build your curriculum.</p>
                    <Link to="/addcourse" className="text-blue-600 dark:text-teal-400 font-bold underline underline-offset-4 hover:text-blue-500 transition-colors">
                        Create your first course
                    </Link>
                </div>
            ) : (
                /* Courses Grid */
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {courses.map((course) => (
                        <div 
                            key={course.courseEnrollmentId} 
                            onClick={() => goto(course.enrollmentId)}
                            className="group relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:border-teal-500/50"
                        >
                            {/* Course Image Container */}
                            <div className="aspect-video w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                                <img
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    src={course.courseImage}
                                    alt={course.name}
                                />
                            </div>

                            {/* Course Content */}
                            <div className="p-5">
                                <div className="mb-4">
                                    <h3 className="text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400 mb-1">
                                        Course Name
                                    </h3>
                                    <p className="text-lg font-bold text-gray-900 dark:text-white line-clamp-1">
                                        {course.name}
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                                    <div>
                                        <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                                            Enrollment ID
                                        </h3>
                                        <p className="text-xs font-mono font-medium text-red-600 dark:text-red-400">
                                            {course.enrollmentId}
                                        </p>
                                    </div>
                                    <div className="w-8 h-8 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-400 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default YourCourses