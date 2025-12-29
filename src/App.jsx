import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/navbar'
import HybridNavbar from './components/HamNav'
import { Outlet } from 'react-router-dom'
import Footer from './components/Footer'
// import ResponsiveNav from './components/HamNav'
function App() {


  return (
    <>
    <div className='dark:bg-black min-h-screen'>
      <div className='flex items-center justify-center pt-3'>
        <HybridNavbar />
      </div>
      <div className="dark:bg-black max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
        <Outlet/>
      </div>
      <div>
        <Footer />
      </div>
    </div>
    </>
  )
}

export default App
