import React, { useEffect, useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

import Sidebar from './Sidebar'
import Navbar from './Navbar'

const Layout = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser');


    if (!currentUser) {
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div className='min-h-screen bg-gray-50 flex'>
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className='flex-1 flex flex-col md:ml-56 transition-all duration-300 min-w-0'>
        <Navbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        <div className='flex-1 overflow-y-auto'>
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default Layout