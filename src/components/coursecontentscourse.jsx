import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaGraduationCap, FaCheckCircle, FaChevronRight } from "react-icons/fa";

function Coursecontentscourse() {
  let { name } = useParams();
  name = decodeURIComponent(name);

  const [course, setCourse] = useState({ contents: [] });
  const [moduleProgressMap, setModuleProgressMap] = useState({});
  const navigate = useNavigate();

  // Fetch course details
  useEffect(() => {
    const init = async () => {
      try {
        const response = await axios.post(
          "https://skillsphere-backend-9v1t.onrender.com/course/ice",
          { name },
          { withCredentials: true }
        );
        setCourse(response.data.course);
      } catch (err) {
        console.error("Error fetching course:", err);
      }
    };
    init();
  }, [name]);

  // Fetch progress for all contents
  useEffect(() => {
    const fetchAllModuleProgress = async () => {
      const progressMap = {};
      for (const content of course.contents) {
        try {
          const moduleRes = await axios.post(
            "https://skillsphere-backend-9v1t.onrender.com/course/modulepercent",
            { name, contentname: content.contentname },
            { withCredentials: true }
          );
          progressMap[content.contentname] = moduleRes.data;
        } catch (err) {
          console.error(
            `Error fetching progress for ${content.contentname}:`,
            err
          );
          progressMap[content.contentname] = { modulepercentage: 0 }; // fallback
        }
      }
      setModuleProgressMap(progressMap);
    };

    if (course.contents.length > 0) {
      fetchAllModuleProgress();
    }
  }, [course.contents, name]);

  const goTo = (name, contentname) => {
    navigate(
      `/allcourses/${encodeURIComponent(name)}/${encodeURIComponent(
        contentname
      )}`
    );
  };

  return (
    <div className="min-h-screen p-4 sm:p-8 transition-all duration-500">
      {/* Course Header Section */}
      <div className="mb-10 flex flex-col sm:flex-row sm:items-center gap-4 border-b border-gray-100 dark:border-gray-800 pb-8">
        <div className="bg-purple-100 dark:bg-purple-900/30 p-4 rounded-2xl">
          <FaGraduationCap className="text-3xl text-purple-600 dark:text-purple-400" />
        </div>
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            {course.name}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1 font-medium">
            Course Syllabus & Chapter Progress
          </p>
        </div>
      </div>

      {/* Chapters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {course.contents.map((content) => {
          const percentage =
            moduleProgressMap[content.contentname]?.modulepercentage || 0;
          const isCompleted = percentage === 100;

          return (
            <div
              key={content._id}
              className="group relative bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 cursor-pointer shadow-sm transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:border-purple-500/50"
              onClick={() => goTo(course.name, content.contentname)}
            >
              <div className="flex flex-col h-full">
                {/* Top Row: Title & Status */}
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {content.contentname}
                  </h3>
                  {isCompleted && (
                    <FaCheckCircle className="text-green-500 text-lg shadow-lg shadow-green-500/20" />
                  )}
                </div>

                {/* Middle Row: Progress Text */}
                <div className="mt-auto">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                      Progress
                    </span>
                    <span className={`text-sm font-black ${isCompleted ? 'text-green-500' : 'text-purple-600 dark:text-purple-400'}`}>
                      {percentage}%
                    </span>
                  </div>

                  {/* Enhanced Progress Bar */}
                  <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-3 p-0.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ease-out shadow-sm ${
                        isCompleted 
                          ? "bg-gradient-to-r from-green-400 to-green-600" 
                          : "bg-gradient-to-r from-purple-500 to-blue-500"
                      }`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    >
                      {/* Subtile pulse effect for incomplete items */}
                      {!isCompleted && <div className="w-full h-full bg-white/20 animate-pulse" />}
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Call to action */}
                <div className="mt-6 flex items-center text-sm font-bold text-purple-600 dark:text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  {isCompleted ? "Review Material" : "Continue Learning"}
                  <FaChevronRight className="ml-2 text-xs transition-transform group-hover:translate-x-1" />
                </div>
              </div>

              {/* Decorative accent for hover */}
              <div className="absolute top-0 left-0 w-1 h-0 bg-purple-500 rounded-full transition-all group-hover:h-full" />
            </div>
          );
        })}
      </div>
      
      {/* Empty State */}
      {course.contents.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
              <p className="text-xl italic">Curriculum content is being updated...</p>
          </div>
      )}
    </div>
  );
}

export default Coursecontentscourse;