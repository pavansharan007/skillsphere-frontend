import './index.css';
import App from './App.jsx';

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ThemeProvider from './contexts/theme.jsx';
import Signup from './components/signup.jsx';
import Home from './components/Home.jsx';
import Login from './components/Signin.jsx';
import SearchCourseWithId from './components/searchCourseWithId.jsx';
import CourseContents from './components/courseContents.jsx';
import Courseinside from './components/courseinside.jsx';
import Coursecontentscourse from './components/coursecontentscourse.jsx';
import { AuthProvider } from './contexts/Authcontext.jsx';
import AddCourse from './components/AddCourse.jsx';
import TeacherSignup from './components/teacher/SignUp.jsx';
import teacherLogin from './components/teacher/LogIn.jsx';
import SignUpSelector from './components/pages/SignUpSelector.jsx';
import SignInSelector from './components/pages/SignInSelector.jsx';
import TeacherLogin from './components/teacher/LogIn.jsx';
import YourCourses from './components/teacher/YourCourses.jsx';
import ViewCourse from './components/teacher/ViewCourse.jsx';
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children:[
      {
        path:'/',
        element:<Home />
      },
      {
        path:'/login',
        element:<Login />
      },{
        path:'/allcourses',
        element:<CourseContents />
      },{
        path:'/allcourses/:name',
        element:<Coursecontentscourse />
      },{
        path:'/allcourses/:name/:contentname',
        element:<Courseinside />
      },{
        path:'/addcourse',
        element:<AddCourse />
      },{
        path:'/teachersignup',
        element:<TeacherSignup />
      },{
        path:'/teacherlogin',
        element:<TeacherLogin />
      },{
        path:'/signup',
        element:<Signup />
      },{
        path:'/yourcourse',
        element:<YourCourses />
      },{
        path:'/searchcourse',
        element:<SearchCourseWithId />
      },{
        path:'/yourcourse/:enrollmentId',
        element:<ViewCourse />
      }
    ]
  },
  {
    path: '/signupselector',
    element: <SignUpSelector />,
    children: [
      {
        path: 'student', // ✅ relative path
        element: <Signup />
      },
      {
        path: 'teacher', // ✅ relative path
        element: <TeacherSignup />
      }
    ]
  },{
    path:'/loginselector',
    element:<SignInSelector />,
    children:[
      {
        path:'teacher',
        element:<TeacherLogin />
      },{
        path:'student',
        element:<Login />
      }
    ]
  }

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
    <ThemeProvider>
      
        <RouterProvider router={router} />
      
    </ThemeProvider>
    </AuthProvider>
     
    
  </StrictMode>
);

