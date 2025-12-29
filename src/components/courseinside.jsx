import axios from 'axios'
import { CheckCircle, Circle, Quote, Trophy, BookOpen } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import confetti from 'canvas-confetti';

function Courseinside() {
  let { name, contentname } = useParams()
  name = decodeURIComponent(name);
  contentname = decodeURIComponent(contentname);

  const [courses, setCourse] = useState({ contents: [] })
  const [coursecontent, setcoursecontent] = useState({ modules: [] })
  const [moduleprogress, setmoduleprogress] = useState(0)
  const [usermarkedmodules, setusermarkedmodules] = useState([])
  const [openModule, setOpenModule] = useState(null);

  const markmodules = async (name, contentname, modulecontent) => {
    try {
      const response = await axios.post(
        "https://skillsphere-backend-9v1t.onrender.com/course/modulecontents",
        { name, contentname, modulecontent },
        { withCredentials: true }
      );

      const { message, markedModules, modulepercentage } = response.data;
      setusermarkedmodules(markedModules);
      setmoduleprogress(modulepercentage);

      toast.success(message, {
        position: "top-right",
        autoClose: 2000,
      });
    } catch (err) {
      console.error(err);
      toast.error("Failed to update module");
    }
  };

  const userProgress = async (name, contentname) => {
    try {
      const response = await axios.post("https://skillsphere-backend-9v1t.onrender.com/course/userprogress", { name, contentname }, {
        withCredentials: true
      })
      const courseProgress = response.data.user.modulesProgress.find(
        (progress) => progress.name === name
      );
      if (!courseProgress) {
        setmoduleprogress(0);
        setusermarkedmodules([]);
        return;
      }
      const contentProgress = courseProgress.contentmarked.find(
        (c) => c.contentname === contentname
      );
      if (!contentProgress) {
        setmoduleprogress(0);
        setusermarkedmodules([]);
        return;
      }
      setmoduleprogress(contentProgress.modulepercentage);
      setusermarkedmodules(contentProgress.markedModules);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    const init = async () => {
      const fetchCourse = async () => {
        const response = await axios.post('https://skillsphere-backend-9v1t.onrender.com/course/ice', { name }, {
          withCredentials: true
        })
        const course = response.data.course
        setCourse(course)
        const content = course.contents.find(c => c.contentname === contentname)
        setcoursecontent(content)
      }
      fetchCourse()
      await userProgress(name, contentname);
    }
    init()
  }, [name, contentname])

  useEffect(() => {
    if (moduleprogress === 100) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10B981', '#3B82F6', '#F59E0B']
      });
      toast.success("🎉 All modules completed! You're a legend!", {
        position: "top-center",
        autoClose: 3000,
      });
    }
  }, [moduleprogress]);

  const quotes = [
    "Learning never exhausts the mind. – Leonardo da Vinci",
    "The expert in anything was once a beginner.",
    "Progress is progress, no matter how small.",
  ];
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-8 transition-colors duration-500">
      <ToastContainer theme="colored" />

      {/* Header & Progress Card */}
      <div className="relative mb-10 overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 sm:p-10 shadow-xl transition-all">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2 text-teal-600 dark:text-teal-400">
            <BookOpen size={20} />
            <span className="text-xs font-bold uppercase tracking-widest">Current Chapter</span>
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
            {contentname}
          </h1>

          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Trophy size={16} className={moduleprogress === 100 ? "text-yellow-500" : "text-gray-400"} />
              <p className="text-sm font-bold text-gray-600 dark:text-gray-400">Course Completion</p>
            </div>
            <span className={`text-sm font-black ${moduleprogress === 100 ? "text-green-500" : "text-blue-500"}`}>
              {moduleprogress}%
            </span>
          </div>

          <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-4 overflow-hidden shadow-inner">
            <div
              className={`h-full rounded-full transition-all duration-1000 ease-out ${
                moduleprogress === 100 
                  ? 'bg-gradient-to-r from-green-400 to-green-600 shadow-[0_0_20px_rgba(16,185,129,0.4)]' 
                  : 'bg-gradient-to-r from-blue-500 to-indigo-600'
              }`}
              style={{ width: `${moduleprogress}%` }}
            >
              <div className="w-full h-full bg-white/20 animate-pulse" />
            </div>
          </div>
        </div>
        {/* Background Decorative Element */}
        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Modules List */}
      <div className="space-y-4">
        {coursecontent.modules.map((module, index) => {
          const isMarked = usermarkedmodules.includes(module.modulecontent);
          return (
            <div
              key={module._id}
              className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                isMarked
                  ? 'border-green-200 dark:border-green-900/30 bg-green-50/50 dark:bg-green-900/10 shadow-sm'
                  : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-blue-400 dark:hover:border-blue-500/50 shadow-sm hover:shadow-md'
              }`}
            >
              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  {/* Custom Checkbox */}
                  <button
                    className={`shrink-0 w-8 h-8 flex items-center justify-center rounded-xl transition-all duration-300 shadow-sm ${
                      isMarked
                        ? 'bg-green-500 text-white rotate-0'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-400 hover:text-blue-500 -rotate-12 hover:rotate-0'
                    }`}
                    onClick={() => markmodules(name, contentname, module.modulecontent)}
                  >
                    {isMarked ? <CheckCircle size={20} strokeWidth={3} /> : <Circle size={20} />}
                  </button>

                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Module {index + 1}</span>
                    <p className={`text-md font-bold transition-colors ${
                      isMarked ? 'text-green-700 dark:text-green-400' : 'text-gray-800 dark:text-gray-200 group-hover:text-blue-600'
                    }`}>
                      {module.modulecontent}
                    </p>
                  </div>
                </div>

                {/* Status Badge */}
                <div className={`hidden sm:block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                  isMarked 
                    ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400' 
                    : 'bg-gray-100 text-gray-400 dark:bg-gray-800'
                }`}>
                  {isMarked ? 'Completed' : 'To Do'}
                </div>
              </div>

              {/* Side Accent */}
              <div className={`absolute left-0 top-0 w-1 h-full transition-all ${isMarked ? 'bg-green-500' : 'bg-transparent group-hover:bg-blue-500'}`} />
            </div>
          )
        })}
      </div>

      {/* Quote Footer */}
      <div className="mt-12 flex flex-col items-center justify-center space-y-4 py-8 border-t border-gray-100 dark:border-gray-800">
        <Quote className="text-gray-300 dark:text-gray-700" size={32} />
        <p className="max-w-md text-center text-sm font-medium italic text-gray-500 dark:text-gray-400 leading-relaxed">
          {randomQuote}
        </p>
      </div>
    </div>
  )
}

export default Courseinside;