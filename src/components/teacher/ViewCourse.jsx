import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/Authcontext';
import { FaTrash, FaPlus, FaSave, FaImage, FaLayerGroup } from 'react-icons/fa';

function EditCourseContents() {
  const { enrollmentId } = useParams();
  const navigate = useNavigate();
  const { teacherLoggedIn } = useAuth();
  const [course, setCourse] = useState(null);
  const [file, setFile] = useState(null);
  const [enrolledStudents,setenrolledstudents]=useState([])
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await axios.post(
          "https://skillsphere-backend-9v1t.onrender.com/teacher/getCourse",
          { enrollmentId },
          { withCredentials: true }
        );
        const raw = response.data.course;
        const coursename = response.data.course.name
        const transformed = {
          ...raw,
          contents: raw.contents.map(content => ({
            ...content,
            id: content._id,
            modules: content.modules.map(mod => ({
              ...mod,
              id: mod._id
            }))
          }))
        };

        setCourse(transformed);

        const res = await axios.post("https://skillsphere-backend-9v1t.onrender.com/teacher/getEnrolledStudents",{name:coursename})
        setenrolledstudents(res.data)
      } catch (err) {
        toast.error("Failed to load course");
        console.error(err);
      }
    };
    fetchCourse();
  }, [enrollmentId]);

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

  const addContent = () => {
    setCourse(prev => ({
      ...prev,
      contents: [
        ...prev.contents,
        { id: Date.now(), contentname: "", contentImage: "", modules: [] }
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

  const submitEditedCourse = async () => {
    try {
      const formData = new FormData();
      if (file) {
        formData.append("file", file);
      }
      formData.append("course", JSON.stringify(course));

      const response = await axios.post(
        "https://skillsphere-backend-9v1t.onrender.com/course/editCourse",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        }
      );

      toast.success("Course updated successfully!");
      navigate('/yourcourse');
    } catch (err) {
      toast.error("Failed to update course");
      console.error(err);
    }
  };

  const deleteCourse = async () => {
    if (window.confirm("Are you sure you want to delete this entire course?")) {
      const response = await axios.post("https://skillsphere-backend-9v1t.onrender.com/course/delete",{enrollmentId:enrollmentId},{withCredentials:true})
      toast.success(response.data.message)
      navigate('/yourcourse')
    }
  }

  if (!teacherLoggedIn) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[80vh] px-4">
        <div className="bg-white dark:bg-gray-900 p-10 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800 text-center">
          <h1 className="text-4xl font-black text-gray-800 dark:text-white mb-2">Access Denied</h1>
          <p className="text-gray-500 dark:text-gray-400">Authentication required to edit contents.</p>
        </div>
      </div>
    );
  }

  if (!course) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500"></div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-8 space-y-8 transition-all duration-500">
      <ToastContainer theme="colored" />
      
      {/* Top Navigation / Actions */}
      <div className='flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/50 dark:bg-gray-900/50 backdrop-blur-md p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm'>
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Edit Course</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Enrollment ID: <span className="font-mono text-teal-500">{enrollmentId}</span></p>
        </div>
        <button
          onClick={deleteCourse}
          className="flex items-center gap-2 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 px-6 py-3 rounded-xl font-bold border dark:hover:text-white border-red-100 dark:border-red-500/20 hover:bg-red-600 hover:text-white dark:hover:bg-red-600 transition-all active:scale-95"
        >
          <FaTrash size={14}  /> <p>Delete Course</p>
        </button>
      </div>
      <p className="text-md ml-7 text-gray-800 dark:text-gray-400">Scroll down to See Enrolled Students</p>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Metadata */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Course Info</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-500 mb-1 block">Course Name</label>
                <input
                  type="text"
                  placeholder="Course Name"
                  className="w-full p-3 bg-gray-50 dark:bg-gray-800 border border-transparent rounded-xl focus:ring-2 focus:ring-teal-500 dark:text-white transition-all outline-none"
                  value={course.name}
                  onChange={(e) => setCourse({ ...course, name: e.target.value })}
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 mb-1 block">Thumbnail Image</label>
                <div className="relative group overflow-hidden rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700 hover:border-teal-500 transition-all">
                  <input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    onChange={(e) => setFile(e.target.files[0])}
                  />
                  {course.courseImage && !file ? (
                    <img src={course.courseImage} alt="Current" className="w-full h-32 object-cover opacity-60 group-hover:scale-105 transition-transform" />
                  ) : (
                    <div className="h-32 flex flex-col items-center justify-center text-gray-400">
                      <FaImage size={24} className="mb-2" />
                      <span className="text-[10px] font-bold uppercase tracking-tighter">Change Image</span>
                    </div>
                  )}
                  {file && (
                    <div className="absolute inset-0 bg-teal-500/90 flex items-center justify-center text-white text-xs font-bold text-center p-2">
                      New image selected: {file.name}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contents Builder */}
        <div className="lg:col-span-2 space-y-6">
          {course.contents.map((content, index) => (
            <div key={content.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm overflow-hidden transition-all hover:border-teal-500/30">
              <div className="p-6 bg-gray-50/50 dark:bg-gray-800/30 flex items-center gap-4">
                <div className="bg-teal-500 text-white w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <input
                  type="text"
                  placeholder="Enter Content Name"
                  className="flex-1 bg-transparent text-lg font-bold border-none focus:ring-0 dark:text-white outline-none"
                  value={content.contentname}
                  onChange={(e) => updateContentField(content.id, "contentname", e.target.value)}
                />
                <button
                  onClick={() => removeContent(content.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <FaTrash size={14} />
                </button>
              </div>

              <div className="p-6 space-y-4">
                {content.modules.map((mod) => (
                  <div key={mod.id} className="flex items-center gap-3 group/module">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                    <input
                      type="text"
                      placeholder="Module/Lesson Name"
                      className="flex-1 p-3 bg-gray-50 dark:bg-gray-800 border border-transparent rounded-xl focus:border-teal-500 dark:text-gray-300 transition-all outline-none"
                      value={mod.modulecontent}
                      onChange={(e) => updateModuleName(content.id, mod.id, e.target.value)}
                    />
                    <button
                      onClick={() => removeModule(content.id, mod.id)}
                      className="opacity-0 group-hover/module:opacity-100 text-red-400 hover:text-red-600 transition-all p-2"
                    >
                      <FaTrash size={12} />
                    </button>
                  </div>
                ))}

                <button
                  onClick={() => addModule(content.id)}
                  className="flex items-center gap-2 text-xs font-bold text-teal-600 dark:text-teal-400 hover:text-teal-500 transition-colors px-2"
                >
                  <FaPlus size={10} /> Add Module
                </button>
              </div>
            </div>
          ))}

          {/* Bottom Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <button
              onClick={addContent}
              className="flex-1 flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white py-4 rounded-xl font-bold hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
            >
              <FaLayerGroup /> Add New Section
            </button>
            <button
              onClick={submitEditedCourse}
              className="flex-1 flex items-center justify-center gap-2 bg-teal-600 text-white py-4 rounded-xl font-bold shadow-xl shadow-teal-500/20 hover:bg-teal-500 transition-all transform active:scale-95"
            >
              <FaSave /> Save All Changes
            </button>
          </div>
        </div>
      </div>
          <h2 className="text-3xl mt-16  font-extrabold text-gray-900 dark:text-white tracking-tight">Enrolled Students</h2>
      <div className="overflow-hidden mt-16 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 shadow-xl transition-all duration-300">
        
  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
    <thead className="bg-gray-50 dark:bg-gray-900/50">
      <tr>
        <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-widest text-gray-500 dark:text-gray-400">
          Full Name
        </th>
        <th className="px-6 py-4 text-center text-xs font-black uppercase tracking-widest text-gray-500 dark:text-gray-400">
          Course Progress
        </th>
      </tr>
    </thead>
    <tbody className="divide-y divide-gray-100 dark:divide-gray-800 bg-transparent">
      {enrolledStudents.map((student, index) => (
        <tr 
          key={index} 
          className="group hover:bg-teal-50/50 dark:hover:bg-teal-900/10 transition-colors duration-200"
        >
          <td className="px-6 py-4">
            <div className="flex items-center gap-3">
              {/* Optional: Simple Initials Avatar */}
              <div className="w-8 h-8 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-[10px] font-bold text-teal-700 dark:text-teal-400 uppercase">
                {student.fullname.charAt(0)}
              </div>
              <span className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                {student.fullname}
              </span>
            </div>
          </td>
          <td className="px-6 py-4">
            <div className="flex flex-col items-center gap-2">
              <span className="text-sm font-black text-gray-700 dark:text-gray-300">
                {student.totalProgress}%
              </span>
              {/* Modern Progress Bar inside the table cell */}
              <div className="w-24 bg-gray-200 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ${
                    student.totalProgress === 100 
                    ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]' 
                    : 'bg-teal-500'
                  }`}
                  style={{ width: `${student.totalProgress}%` }}
                />
              </div>
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
  
  {/* Empty State Footer (Visible if 0 students) */}
  {enrolledStudents.length === 0 && (
    <div className="py-12 text-center">
      <p className="text-sm text-gray-500 dark:text-gray-500 italic">No students enrolled yet.</p>
    </div>
  )}
</div>
    </div>
  );
}

export default EditCourseContents;