import React, { useState } from 'react'
import { Outlet, NavLink } from 'react-router-dom'
import { Menu } from 'lucide-react'

import AdminSidebar from './AdminSidebar'

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className='min-h-screen bg-gray-50 flex flex-col md:flex-row'>
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white shadow-sm sticky top-0 z-20">
        <NavLink to="/admin" onClick={() => setIsSidebarOpen(false)}>
          <p className="bg-gradient-to-r from-red-600 to-orange-400 bg-clip-text text-transparent text-2xl font-bold">
            Chodyam.Ai Admin
          </p>
        </NavLink>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          <Menu className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      <div className='flex flex-1 relative'>
        <AdminSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        <div className='flex-1 overflow-y-auto md:ml-56 p-4 sm:p-6'>
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default AdminLayout