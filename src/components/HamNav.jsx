import React from "react";
import {
  Navbar,
  IconButton,
  Drawer,
} from "@material-tailwind/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { NavLink, Link, useLocation } from "react-router-dom";
import ThemeToggle from "./themeToggle.jsx";
import Logo from "./logo.jsx";
import { useAuth } from "../contexts/Authcontext.jsx";
import { Button } from '@headlessui/react'
import { 
  BookOpen, 
  PlusCircle, 
  Search, 
  LayoutDashboard, 
  LogOut, 
  Home, 
  User,
  Settings
} from "lucide-react";

export default function HybridNavbar() {
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);
  const { loggedIn, loading, logout, teacherLoggedIn, teacherLogout } = useAuth();
  const location = useLocation();

  const toggleDrawer = () => setIsDrawerOpen(!isDrawerOpen);

  // Unified Link Styling Logic
  const getLinkClass = (path, isMobile = false) => {
    const isActive = location.pathname === path;
    const baseClass = isMobile 
      ? "flex items-center gap-4 w-full px-5 py-4 rounded-2xl text-lg font-bold transition-all "
      : "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ";
    
    return baseClass + (isActive
      ? "bg-teal-500/10 text-teal-600 dark:bg-teal-400/10 dark:text-teal-400 shadow-sm"
      : "text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-900");
  };

  // Centralized Navigation Content
  const NavContent = ({ mobile = false }) => (
    <>
      <Link to="/" className={getLinkClass("/", mobile)} onClick={() => setIsDrawerOpen(false)}>
        <Home size={mobile ? 22 : 18} /> Home
      </Link>
      
      {/* Student Specific Links */}
      {loggedIn && (
        <>
          <Link to="/allcourses" className={getLinkClass("/allcourses", mobile)} onClick={() => setIsDrawerOpen(false)}>
            <BookOpen size={mobile ? 22 : 18} /> My Learning
          </Link>
          <Link to="/searchcourse" className={getLinkClass("/searchcourse", mobile)} onClick={() => setIsDrawerOpen(false)}>
            <Search size={mobile ? 22 : 18} /> Enroll by ID
          </Link>
        </>
      )}

      {/* Teacher Specific Links */}
      {teacherLoggedIn && (
        <>
          <Link to="/yourcourse" className={getLinkClass("/yourcourse", mobile)} onClick={() => setIsDrawerOpen(false)}>
            <LayoutDashboard size={mobile ? 22 : 18} /> Instructor Dashboard
          </Link>
          <Link to="/addcourse" className={getLinkClass("/addcourse", mobile)} onClick={() => setIsDrawerOpen(false)}>
            <PlusCircle size={mobile ? 22 : 18} /> Create Course
          </Link>
        </>
      )}
    </>
  );

  return (
    <>
      <div className="w-full flex justify-center sticky top-2 z-50 px-4">
        <Navbar className="max-w-7xl w-full bg-white/90 dark:bg-gray-900 backdrop-blur-xl border border-gray-200 dark:border-gray-800 shadow-2xl rounded-[24px] px-4 py-2 lg:px-6 transition-all">
          <div className="flex items-center justify-between">
            
            {/* Branding & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <div className="lg:hidden">
                <IconButton variant="text" onClick={toggleDrawer} className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-900 rounded-xl">
                  {isDrawerOpen ? <XMarkIcon className="h-7 w-7" /> : <Bars3Icon className="h-7 w-7" />}
                </IconButton>
              </div>
              <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <Logo size={42} />
                
              </Link>
            </div>

            {/* Desktop Center Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              <NavContent />
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="hidden sm:block">
                <ThemeToggle />
              </div>

              {!loggedIn && !teacherLoggedIn ? (
                <div className="flex items-center gap-4">
                  <Link to="/loginselector" className="hidden sm:block text-sm font-bold text-gray-500 dark:text-gray-400 hover:text-black">
                    Sign In
                  </Link>
                  <Link to="/signupselector">
                    <Button className="bg-teal-600 hover:bg-teal-500 text-white px-5 py-2.5 rounded-xl text-sm font-black shadow-lg shadow-teal-500/20 active:scale-95 transition-all">
                      JOIN
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  {/* Persona Badge */}
                  <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-lg">
                    <User size={14} className="text-teal-500" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                      {teacherLoggedIn ? 'Educator' : 'Student'}
                    </span>
                  </div>

                  <Button
                    onClick={() => (teacherLoggedIn ? teacherLogout() : logout())}
                    className="bg-red-500 hover:bg-red-600 text-white p-2.5 rounded-xl shadow-lg shadow-red-500/20 active:scale-95 transition-all"
                  >
                    <LogOut size={18} />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </Navbar>
      </div>

      {/* Mobile Sidebar Drawer */}
      <Drawer
        open={isDrawerOpen}
        onClose={toggleDrawer}
        className="p-6 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col"
      >
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-2">
            <Logo size={40} />
            
          </div>
          <IconButton variant="text" onClick={toggleDrawer} className="dark:text-white rounded-xl">
            <XMarkIcon className="h-7 w-7" />
          </IconButton>
        </div>

        {/* Unified Links in Drawer */}
        <div className="flex flex-col gap-2 flex-grow">
          <NavContent mobile />
        </div>

        {/* Drawer Bottom Actions */}
        <div className="mt-auto pt-8 border-t border-gray-100 dark:border-gray-900">
          <div className="flex items-center justify-between mb-8 px-4 py-3 bg-gray-50 dark:bg-gray-900 rounded-2xl">
            <div className="flex items-center gap-3">
              <Settings size={18} className="text-gray-400" />
              <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Theme</span>
            </div>
            <ThemeToggle />
          </div>

          {!loading && !loggedIn && !teacherLoggedIn ? (
            <div className="grid grid-cols-2 gap-4">
              <Link to="/loginselector" onClick={toggleDrawer} className="w-full">
                <Button className="w-full py-4 text-gray-900 dark:text-white font-bold border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm">
                  Sign In
                </Button>
              </Link>
              <Link to="/signupselector" onClick={toggleDrawer} className="w-full">
                <Button className="w-full py-4 bg-teal-600 text-white font-bold rounded-2xl shadow-xl shadow-teal-500/20">
                  Join
                </Button>
              </Link>
            </div>
          ) : (
            <Button
              onClick={() => {
                teacherLoggedIn ? teacherLogout() : logout();
                toggleDrawer();
              }}
              className="w-full py-5 bg-red-500 text-white font-black rounded-2xl shadow-xl shadow-red-500/20 flex items-center justify-center gap-3"
            >
              <LogOut size={22} /> Log Out
            </Button>
          )}
        </div>
      </Drawer>
    </>
  );
}