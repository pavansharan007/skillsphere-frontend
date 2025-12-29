import React, { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import { useAuth } from '../contexts/Authcontext';
import { FaPlus, FaTrash, FaCloudUploadAlt, FaLayerGroup } from 'react-icons/fa';

function AddCourse() {
  const { teacherLoggedIn } = useAuth();
  const [course, setCourse] = useState({
    name: "",
    contents: []
  });
  const [file, setFile] = useState(null);

  // --- Logic maintained exactly as original ---
  const addContent = () => {
    setCourse(prev => ({
      ...prev,
      contents: [
        ...prev.contents,
        {
          id: Date.now(),
          contentname: "",
          modules: []
        }
      ]
    }));
  };

  const removeContent = (contentId) => {
    const updated = course.contents.filter(c => c.id !== contentId);
    setCourse(prev => ({ ...prev, contents: updated }));
  };

  const addModule = (contentId) => {
    const updated = course.contents.map(content => {
      if (content.id === contentId) {
        return {
          ...content,
          modules: [...content.modules, { id: Date.now(), modulecontent: "" }]
        };
      }
      return content;
    });
    setCourse(prev => ({ ...prev, contents: updated }));
  };

  const removeModule = (contentId, moduleId) => {
    const updated = course.contents.map(content => {
      if (content.id === contentId) {
        const filteredModules = content.modules.filter(m => m.id !== moduleId);
        return { ...content, modules: filteredModules };
      }
      return content;
    });
    setCourse(prev => ({ ...prev, contents: updated }));
  };

  const updateContentField = (contentId, field, value) => {
    const updated = course.contents.map(content =>
      content.id === contentId ? { ...content, [field]: value } : content
    );
    setCourse(prev => ({ ...prev, contents: updated }));
  };

  const updateModuleName = (contentId, moduleId, value) => {
    const updated = course.contents.map(content => {
      if (content.id === contentId) {
        const updatedModules = content.modules.map(module =>
          module.id === moduleId ? { ...module, modulecontent: value } : module
        );
        return { ...content, modules: updatedModules };
      }
      return content;
    });
    setCourse(prev => ({ ...prev, contents: updated }));
  };

  const submitCourse = async () => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("name", course.name);
      formData.append("contents", JSON.stringify(course.contents));

      const response = await axios.post(
        "https://skillsphere-backend-9v1t.onrender.com/course/postcourse",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true
        }
      );

      toast.success("Course created successfully!");
      console.log(response.data);
    } catch (err) {
      toast.error("Failed to create course");
      console.error(err);
    }
  };

  if (!teacherLoggedIn) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[80vh] px-4 text-center">
        <div className="p-8 bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800">
            <h1 className="text-6xl font-black text-gray-200 dark:text-gray-800 mb-4">404</h1>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Access Restricted</h2>
            <p className="text-gray-500 dark:text-gray-400">Please login to access the Course Builder</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-8 transition-all duration-500">
      <ToastContainer theme="colored" />
      
      {/* Header Section */}
      <div className="mb-10 text-center sm:text-left">
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Course Builder
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Design and structure your curriculum with modules and content.
        </p>
      </div>

      <div className="space-y-8">
        {/* Course Info Card */}
        <div className="bg-white/80 dark:bg-gray-900/50 backdrop-blur-md p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Course Title</label>
              <input
                type="text"
                placeholder="e.g., Advanced React Patterns"
                className="w-full p-4 bg-gray-50 dark:bg-gray-800 border-none rounded-xl focus:ring-2 focus:ring-teal-500 dark:text-white transition-all shadow-inner"
                value={course.name}
                onChange={(e) => setCourse({ ...course, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Cover Image</label>
              <div className="relative group">
                <input
                  type="file"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  onChange={(e) => setFile(e.target.files[0])}
                />
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700 group-hover:border-teal-500 transition-colors flex items-center justify-center gap-3">
                  <FaCloudUploadAlt className="text-teal-500 text-xl" />
                  <span className="text-gray-500 dark:text-gray-400 text-sm truncate">
                    {file ? file.name : "Upload course thumbnail"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contents List */}
        <div className="space-y-6">
          {course.contents.map((content, index) => (
            <div key={content.id} className="relative group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 sm:p-8 rounded-3xl shadow-xl transition-all hover:shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-teal-500 text-white w-8 h-8 rounded-lg flex items-center justify-center font-bold shadow-lg shadow-teal-500/30">
                  {index + 1}
                </div>
                <input
                  type="text"
                  placeholder="Section Name (e.g. Introduction)"
                  className="flex-1 text-xl font-bold bg-transparent border-b-2 border-transparent focus:border-teal-500 focus:outline-none dark:text-white"
                  value={content.contentname}
                  onChange={(e) => updateContentField(content.id, "contentname", e.target.value)}
                />
                <button
                  onClick={() => removeContent(content.id)}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  title="Remove Section"
                >
                  <FaTrash />
                </button>
              </div>

              {/* Modules within Content */}
              <div className="space-y-4 ml-0 sm:ml-11">
                {content.modules.map((mod) => (
                  <div key={mod.id} className="flex items-center gap-3 group/module">
                    <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-700" />
                    <input
                      type="text"
                      placeholder="Module Lesson Title"
                      className="flex-1 p-3 bg-gray-50 dark:bg-gray-800/50 border border-transparent rounded-xl focus:border-teal-500 focus:bg-white dark:focus:bg-gray-800 dark:text-gray-300 transition-all outline-none"
                      value={mod.modulecontent}
                      onChange={(e) => updateModuleName(content.id, mod.id, e.target.value)}
                    />
                    <button
                      onClick={() => removeModule(content.id, mod.id)}
                      className="opacity-0 group-hover/module:opacity-100 p-2 text-red-400 hover:text-red-600 transition-all"
                    >
                      <FaTrash size={14} />
                    </button>
                  </div>
                ))}

                <button
                  onClick={() => addModule(content.id)}
                  className="flex items-center gap-2 text-sm font-bold text-teal-600 dark:text-teal-400 hover:text-teal-700 transition-colors mt-4"
                >
                  <FaPlus size={12} /> Add Module
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-gray-200 dark:border-gray-800">
          <button
            onClick={addContent}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white px-8 py-4 rounded-2xl font-bold transition-all transform active:scale-95"
          >
            <FaLayerGroup /> Add New Section
          </button>
          
          <button
            onClick={submitCourse}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-500 text-white px-10 py-4 rounded-2xl font-black text-lg shadow-xl shadow-teal-500/20 transition-all transform hover:-translate-y-1 active:scale-95"
          >
            Publish Course
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddCourse;