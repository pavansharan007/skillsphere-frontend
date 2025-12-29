import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import Input from './input'
import { Search, BookOpen, Fingerprint, CheckCircle2 } from 'lucide-react';
import axios from 'axios';

function SearchCourseWithId() {
    const { register, handleSubmit } = useForm()
    const [course, setcourse] = useState(null)
    const [ice, setice] = useState(null)
    const [message, setmessage] = useState(null)

    const getCourse = async (data) => {
        try {
            setcourse(null);
            setmessage(null);
            const response = await axios.post("https://skillsphere-backend-9v1t.onrender.com/user/checkid", data, { withCredentials: true })
            setcourse(response.data.foundCourse)
            console.log(response.data)
            setice(response.data.flag)
        } catch (error) {
            setice(false)
        }
    }

    const checkId = async (data) => {
        console.log(data)
        const res = await axios.post("https://skillsphere-backend-9v1t.onrender.com/user/enroll", data, { withCredentials: true })
        setmessage(res.data)
    }

    return (
        <div className="max-w-2xl mx-auto p-6 transition-all duration-500">
            {/* Search Header */}
            <div className="text-center mb-8">
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    Find Private Course
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mt-2">
                    Enter the unique enrollment ID shared by your instructor.
                </p>
            </div>

            {/* Search Form */}
            <form onSubmit={handleSubmit(getCourse)} className="mb-10">
                <div className="flex items-center gap-2 p-2 bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800">
                    <div className="flex-1 flex items-center px-4">
                        <Fingerprint className="text-gray-400 mr-3" size={20} />
                        <input
                            placeholder="Enter enrollment id (e.g. ABC12)"
                            className="w-full py-3 bg-transparent outline-none text-gray-900 dark:text-white placeholder:text-gray-500"
                            {...register('courseEnrollmentId', { required: true })}
                        />
                    </div>
                    <button 
                        type="submit" 
                        className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl transition-all active:scale-95 flex items-center justify-center shadow-lg shadow-blue-600/20"
                    >
                        <Search size={20} />
                    </button>
                </div>
            </form>

            {/* Result Section */}
            <div className="min-h-[300px] flex items-start justify-center">
                {course ? (
                    <div className="w-full bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
                        <div className="flex flex-col md:flex-row">
                            {/* Image Section */}
                            <div className="md:w-1/3 aspect-video md:aspect-square bg-gray-100 dark:bg-gray-800 overflow-hidden">
                                <img
                                    className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                                    src={course.courseImage}
                                    alt={course.name}
                                />
                            </div>

                            {/* Info Section */}
                            <div className="md:w-2/3 p-6 flex flex-col justify-between">
                                <div className="space-y-4">
                                    <div>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">Course Found</span>
                                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">
                                            {course.name}
                                        </h1>
                                    </div>
                                    
                                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                                        <BookOpen size={16} />
                                        <span>ID: <span className="font-mono font-bold text-red-600 dark:text-red-400">{course.courseEnrollmentId}</span></span>
                                    </div>
                                </div>

                                <div className="mt-8 space-y-4">
                                    <button
                                        className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/30 active:scale-95"
                                        onClick={() => checkId({ courseEnrollmentId: course.courseEnrollmentId })}
                                    >
                                        <CheckCircle2 size={18} />
                                        Enroll Now
                                    </button>

                                    {message && (
                                        <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                                            <p className="text-green-600 dark:text-green-400 text-center text-xs font-bold animate-pulse">
                                                {message}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-12 px-6 border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-3xl w-full">
                        <div className="bg-gray-50 dark:bg-gray-800/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search className="text-gray-300" size={28} />
                        </div>
                        <p className="text-gray-400 font-medium">No course found with that ID</p>
                        <p className="text-xs text-gray-500 mt-1">Please double check the characters and try again.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default SearchCourseWithId