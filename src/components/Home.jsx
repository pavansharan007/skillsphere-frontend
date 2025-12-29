import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/Authcontext';
import { 
  GraduationCap, 
  Presentation, // Fixed: Replaced ChalkboardTeacher
  Search, 
  BarChart3, 
  Zap, 
  Layout, 
  ShieldCheck,
  ChevronRight,
  ArrowRight // Added this to replace the manual SVG function
} from 'lucide-react';

function Home() {
    const { loggedIn, teacherLoggedIn } = useAuth();
    const [role, setRole] = useState('student'); 

    const content = {
        student: {
            badge: "Access Private Classrooms",
            title: "Learn at your ",
            titleAccent: "own pace",
            description: "Enroll in exclusive courses using ID access, track your chapter-wise progress, and master new skills with a personalized student dashboard.",
            features: [
                { icon: <Search size={20}/>, text: "Enroll via ID" },
                { icon: <BarChart3 size={20}/>, text: "Track Progress" },
                { icon: <ShieldCheck size={20}/>, text: "Private Access" }
            ],
            // Logic: Redirect to dashboard if logged in, else signup
            cta: loggedIn ? "/allcourses" : "/signup",
            ctaText: loggedIn ? "Go to Dashboard" : "Start Learning"
        },
        teacher: {
            badge: "Educator Dashboard 2.0",
            title: "Build & Manage ",
            titleAccent: "Curriculums",
            description: "Create structured courses with nested modules, manage student enrollment via unique IDs, and monitor how your students engage with your content.",
            features: [
                { icon: <Layout size={20}/>, text: "Course Builder" },
                { icon: <Zap size={20}/>, text: "Instant Publishing" },
                { icon: <Presentation size={20}/>, text: "Teacher Tools" } // Fixed icon
            ],
            // Logic: Redirect to teacher dashboard if logged in, else signup
            cta: teacherLoggedIn ? "/yourcourse" : "/teachersignup",
            ctaText: teacherLoggedIn ? "Manage Courses" : "Start Teaching"
        }
    };

    const active = content[role];

    return (
        <div className=" dark:bg-gray-950 transition-colors duration-500 overflow-hidden">
            {/* Background Glow */}
            <div className={`absolute top-0 left-1/2 -translate-x-1/2  rounded-full blur-[120px] opacity-20 pointer-events-none transition-colors duration-700 ${role === 'student' ? 'bg-teal-500' : 'bg-purple-600'}`}></div>

            <div className="relative  mx-auto px-6 pt-16 pb-24 sm:pt-24 lg:pt-32">
                
                {/* ROLE SELECTOR SWITCH */}
                <div className="flex justify-center mb-12">
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-1.5 rounded-2xl flex gap-1 shadow-xl">
                        <button 
                            onClick={() => setRole('student')}
                            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all ${role === 'student' ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
                        >
                            <GraduationCap size={18} /> Student
                        </button>
                        <button 
                            onClick={() => setRole('teacher')}
                            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all ${role === 'teacher' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
                        >
                            <Presentation size={18} /> Teacher
                        </button>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    
                    {/* LEFT SIDE: DYNAMIC TEXT */}
                    <div className="text-center lg:text-left space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
                        <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border transition-colors ${role === 'student' ? 'bg-teal-500/10 border-teal-500/20 text-teal-700 dark:text-teal-400' : 'bg-purple-500/10 border-purple-500/20 text-purple-700 dark:text-purple-400'}`}>
                            {active.badge}
                        </div>

                        <h1 className="text-5xl sm:text-7xl font-black text-gray-900 dark:text-white tracking-tight leading-[1.1]">
                            {active.title} 
                            <span className={`block text-transparent bg-clip-text bg-gradient-to-r ${role === 'student' ? 'from-teal-500 to-blue-600' : 'from-purple-500 to-pink-500'}`}>
                                {active.titleAccent}
                            </span>
                        </h1>

                        <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
                            {active.description}
                        </p>

                        <div className="flex flex-wrap justify-center lg:justify-start gap-6">
                            {active.features.map((feat, i) => (
                                <div key={i} className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
                                    <span className={role === 'student' ? 'text-teal-500' : 'text-purple-500'}>{feat.icon}</span>
                                    {feat.text}
                                </div>
                            ))}
                        </div>

                        <div className="pt-4">
                            <Link
                                to={active.cta}
                                className={`inline-flex items-center gap-3 px-10 py-4 rounded-2xl text-white font-black text-lg transition-all transform hover:-translate-y-1 active:scale-95 shadow-2xl ${role === 'student' ? 'bg-teal-600 hover:bg-teal-500 shadow-teal-500/20' : 'bg-purple-700 hover:bg-purple-600 shadow-purple-500/20'}`}
                            >
                                {active.ctaText} <ChevronRight size={20} strokeWidth={3} />
                            </Link>
                        </div>
                    </div>

                    {/* RIGHT SIDE: DYNAMIC VISUAL */}
                    <div className="relative group animate-in fade-in slide-in-from-right-8 duration-700">
                        <div className={`absolute -inset-4 rounded-[40px] blur-2xl opacity-10 transition-colors ${role === 'student' ? 'bg-teal-500' : 'bg-purple-500'}`}></div>
                        
                        <div className="relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-[32px] overflow-hidden shadow-2xl">
                            <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            </div>
                            <div className="aspect-[4/3] bg-gray-50 dark:bg-gray-800 p-8">
                                {role === 'student' ? (
                                    <div className="space-y-6">
                                        <div className="h-8 w-1/2 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="h-32 bg-teal-500/20 border-2 border-teal-500/30 rounded-2xl p-4 flex flex-col justify-end">
                                                <div className="h-2 w-full bg-teal-500 rounded-full"></div>
                                            </div>
                                            <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-2xl"></div>
                                        </div>
                                        <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded-2xl"></div>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        <div className="flex justify-between">
                                            <div className="h-6 w-1/3 bg-purple-500/30 rounded-lg"></div>
                                            <div className="h-10 w-10 bg-purple-500 rounded-full"></div>
                                        </div>
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="h-12 w-full border border-purple-500/20 rounded-xl bg-purple-500/5 flex items-center px-4 gap-3">
                                                <div className="w-4 h-4 rounded bg-purple-500/40"></div>
                                                <div className="h-2 w-1/2 bg-purple-500/20 rounded"></div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="relative max-w-7xl mx-auto px-6 py-24 border-t border-gray-100 dark:border-gray-900">
    <div className="text-center mb-16">
        <h2 className={`text-sm font-bold uppercase tracking-[0.3em] mb-3 ${role === 'student' ? 'text-teal-500' : 'text-purple-500'}`}>
            Platform Advantages
        </h2>
        <h3 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
            Everything you need to <span className="italic">excel</span>
        </h3>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Feature 1 */}
        <div className="group p-8 hover:-translate-y-2 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-2xl transition-all duration-300">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-colors ${role === 'student' ? 'bg-teal-500/10 text-teal-600' : 'bg-purple-500/10 text-purple-600'}`}>
                {role === 'student' ? <ShieldCheck /> : <Zap />}
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {role === 'student' ? "Secure ID Enrollment" : "Instant Access Control"}
            </h4>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                {role === 'student' 
                    ? "No more searching through thousands of courses. Use your teacher's unique ID to jump straight into your private classroom."
                    : "Generate unique IDs for your courses. Control exactly who sees your content without worrying about public leaks."}
            </p>
        </div>

        {/* Feature 2 */}
        <div className="group p-8 hover:-translate-y-2 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-2xl transition-all duration-300">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-colors ${role === 'student' ? 'bg-teal-500/10 text-teal-600' : 'bg-purple-500/10 text-purple-600'}`}>
                <BarChart3 />
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {role === 'student' ? "Granular Tracking" : "Student Insights"}
            </h4>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                {role === 'student' 
                    ? "See exactly which modules you've completed. Our chapter-wise progress bars keep you motivated until the very end."
                    : "Monitor how your class is performing. See which sections are most engaging and where students spend the most time."}
            </p>
        </div>

        {/* Feature 3 */}
        <div className="group p-8 hover:-translate-y-2 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-2xl transition-all duration-300">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-colors ${role === 'student' ? 'bg-teal-500/10 text-teal-600' : 'bg-purple-500/10 text-purple-600'}`}>
                <Layout />
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Modern Experience
            </h4>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                A clean, distraction-free interface built for the next generation of learning. Beautiful dark mode and mobile-first design included.
            </p>
        </div>
    </div>
</div>

{/* STATS STRIP */}
<div className="bg-gray-900 rounded-lg dark:bg-white py-16">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div>
            <p className="text-4xl font-black text-white dark:text-gray-900">10k+</p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">Active Students</p>
        </div>
        <div>
            <p className="text-4xl font-black text-white dark:text-gray-900">500+</p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">Expert Teachers</p>
        </div>
        <div>
            <p className="text-4xl font-black text-white dark:text-gray-900">250k</p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">Lessons Finished</p>
        </div>
        <div>
            <p className="text-4xl font-black text-white dark:text-gray-900">99.9%</p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">Uptime</p>
        </div>
    </div>
</div>

{/* FINAL CALL TO ACTION */}
<div className="relative py-24 px-6 rounded-xl overflow-hidden">
    <div className={`absolute inset-0 opacity-10 ${role === 'student' ? 'bg-teal-500' : 'bg-purple-500'}`}></div>
    <div className="relative max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-black text-gray-900 dark:text-white mb-6">
            Ready to transform your <br />
            educational journey?
        </h2>
        <Link
            to={active.cta}
            className={`inline-flex items-center gap-4 px-12 py-5 rounded-2xl text-white font-black text-xl transition-all transform hover:scale-105 shadow-2xl ${role === 'student' ? 'bg-teal-600 shadow-teal-500/40' : 'bg-purple-700 shadow-purple-500/40'}`}
        >
            Get Started Now <ArrowRight size={24} />
        </Link>
    </div>
</div>
        </div>
    );
}

export default Home;