// import React from 'react'
// import axios from "axios"
// import { useLocation, useParams } from 'react-router-dom'
// import { useState } from 'react'
// import { useEffect } from 'react'
// import { ChevronUp, ChevronDown, Circle,CheckCircle } from 'lucide-react'
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';


// function Course() {
    
//     const location = useLocation()

//     const [course, setCourse] = useState({ contents: [] });
//     const [userprogress,setUserprogress]=useState({})
//     const [courseprogress,setcoursepropgress]=useState('')
//     const [moduleProgressMap, setModuleProgressMap] = useState({});
//     const [buttonLoading, setButtonLoading] = useState(null); 
//     const [openModule, setOpenModule] = useState(null); // 👈 dropdown state
//     const[openContent,setOpencontent]=useState(null)//content dropwon

//     // const fetchCourse =async()=>{
        
//     //     const response = await axios.post('http://localhost:8000/course/ice',{name:name},{
//     //         withCredentials: true
//     //     })
//     //     console.log(response.data.course)
//     //     setCourse(response.data.course)
//     // }
//     const markModules = async(name,contentname,modulecontent)=>{
//         const res=await axios.post("http://localhost:8000/course/modulecontents",{name,contentname,modulecontent},
//             {
//                 withCredentials: true
//             }
            
//         )
//         console.log(res.data.fetchedUser)
//         const message = res.data.message; // e.g., "HTML Basics marked"
//         toast.success(message, {
//             position: "top-right",
//             autoClose: 2000,
//         });

//         await userProgress(contentname);
//         // ✅ update module progress for this content only
//         const moduleRes = await axios.post(
//             "http://localhost:8000/course/modulepercent",
//             { contentname },
//             { withCredentials: true }
//         );

//         setModuleProgressMap((prev) => ({
//         ...prev,
//         [contentname]: moduleRes.data,
//         }));
//         setButtonLoading(null);

//     }
//     const userProgress=async(contentname)=>{

//         try {
//         const response=await axios.post("http://localhost:8000/course/userprogress",{name:name,contentname}
//             ,{
//                 withCredentials: true
//             }
//         )
//         setUserprogress(response.data)
//         setcoursepropgress(response.data.courseprogress)
        
//         console.log(response.data)
//         } catch (error) {
//             console.log(error)
//         }
//     }
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         const init = async () => {
//             setLoading(true);
//             const response = await axios.post('http://localhost:8000/course/ice',{name:name},{
//             withCredentials: true
//             })

//             const fetchedCourse = response.data.course;
//             setCourse(fetchedCourse);
//             const progressMap = {}; 
//             for (const content of fetchedCourse.contents) {
//                 const moduleRes = await axios.post(
//                 'http://localhost:8000/course/modulepercent',
//                 { contentname: content.contentname },
//                 { withCredentials: true }
//             );
//             progressMap[content.contentname] = moduleRes.data;
//         }
//         setModuleProgressMap(progressMap);

//         if (fetchedCourse.contents.length > 0) {
//             const firstContentName = fetchedCourse.contents[0].contentname;
//             await userProgress(firstContentName); // ✅ use fetchedCourse, not course
//         }

//         setLoading(false);
//         };
//         init();
//     }, []);

//     const toggleModule = (moduleId) => {
//         setOpenModule(openModule === moduleId ? null : moduleId);
//     };
    

//     console.log(userprogress)

//     return loading ? (
//         <div className="flex justify-center items-center h-screen">
//             <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
//         </div>
//     )  
//     :(
//         <div>

//             <div className='flex flex-col'>
//             <h1>{course.name}</h1>
//             <div className='flex items-center'>
//             <p className='font-extralight text-sm'>• Progress</p>&nbsp;
//             <p className='font-extralight text-sm'>{`(${Math.floor(userprogress.courseProgress)}%)`}</p>
//             </div>
//             <div className="w-full bg-gray-300 rounded-full h-4 mt-2">
                
//                 <div
//                     className={`h-4 rounded-full transition-all duration-500 ${
//                     userprogress.courseProgress === 100 ? 'bg-green-500' : 'bg-blue-500'
//                     }`}
//                     style={{ width: `${userprogress.courseProgress}%` }}
//                 ></div>
//             </div>
            


//             {course.contents.map((content)=>{
                
                
//             return (
                
//                 <div key={content.contentname} className='mt-4 border border-black p-4'>
//                     <p className='text-black'>{content.contentname}</p>
//                     <div className='flex items-center'>
//                     <p className='font-extralight text-sm'>• Progress</p>&nbsp;
//                     <p className='font-extralight text-sm'>{`(${moduleProgressMap[content.contentname]?.modulepercentage}%)`}</p>
//                 </div>
//             <div className="w-full bg-gray-300 rounded-full h-2 mt-2">
                
//                 <div
//                     className={`h-2 rounded-full transition-all duration-500 ${
//                     moduleProgressMap[content.contentname]?.modulepercentage === 100 ? 'bg-green-500' : 'bg-blue-500'
//                     }`}
//                     style={{ width: `${moduleProgressMap[content.contentname]?.modulepercentage}%` }}
//                 ></div>
//             </div>

                    
//                     {content.modules.map((module)=>{
                    
//                     return (
                        
//                         <div key={module.modulecontent} className='border w-auto h-auto mt-4 border-black rounded-md gap-3 p-3'>
//                             <div className='flex justify-between items-center'>
//                             {/* Completion Button */}
//                             <  button
//                                 onClick={(e) => {
//                                 e.stopPropagation();
//                                 markModules(course.name, content.contentname, module.modulecontent);
//                                 }}
//                             className={`rounded-full w-6 h-6 border-2 ${
//                             userprogress.modules?.some(
//                                 (mod) => mod.markedModules.includes(module.modulecontent)
//                             )
//                             ? "bg-green-100 text-green-700"
//                             : "bg-white text-gray-500"
//                             }`}
//                             >
//                             {userprogress.modules?.some(
//                                 (mod) => mod.markedModules.includes(module.modulecontent)
//                             ) ? (
//                             <CheckCircle className='w-6 h-6' />
//                             ) : (
//                                 <Circle className='w-6 h-6' />
//                             )}
//                         </button>

//                         {/* Module Title */}
//                         <p className='text-black pl-4 flex-1'>{module.modulecontent}</p>

//                             {/* Toggle Dropdown Button */}
//                         <button
//                         onClick={() => toggleModule(module.modulecontent)}
//                         className="text-sm text-blue-600 hover:underline flex items-center gap-1"
//                         >
//                         {openModule === module.modulecontent ? (
//                             <>
//                             <ChevronUp />
                            
//                             </>
//                         ) : (
//                             <>
//                             <ChevronDown />
                            
//                             </>
//                         )}
//                         </button>
//                         </div>

//                         {/* Dropdown Content */}
//                         {openModule === module.modulecontent && (
//                         <div className="mt-3 bg-gray-100 rounded-md shadow-sm p-3">
//                             <p className="text-sm text-gray-700">
//                             📘 Description: This module covers the basics of {module.modulecontent}.
//                             </p>
//                             <p className="text-sm text-gray-700">⏱️ Estimated Time: 30 mins</p>
//                             <a href="#" className="text-blue-500 hover:underline text-sm">
//                                 🔗 View Resource
//                             </a>
//                         </div>
//                         )}
//                     </div>

                        
//                     )})}

//                 </div>
//             )})}
//             </div>
//             <ToastContainer position="top-right" autoClose={3000} />
//         </div>
        

//     )
// }

// export default Course
