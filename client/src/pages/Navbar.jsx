import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Menu } from 'lucide-react'

const Navbar = ({ onToggleSidebar }) => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'))
    if (currentUser) {
      setUser(currentUser)
    }
  }, [])

  const logoutUser = () => {
    localStorage.removeItem('currentUser')
    navigate('/')
  }
  return (
    <div className='shadow bg-white sticky top-0 z-20'>
      <nav className='flex items-center justify-between w-full px-4 sm:px-8 py-3.5 text-slate-800 transition-all'>
        <div className='flex items-center gap-4'>
          <button
            onClick={onToggleSidebar}
            className='p-2 hover:bg-gray-100 rounded-lg md:hidden'
          >
            <Menu className='w-6 h-6' />
          </button>
          <NavLink to="/" >
            <p className="font-orbitron bg-gradient-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent text-2xl sm:text-3xl font-bold px-2">
              Chodyam.Ai
            </p>
          </NavLink>
        </div>
        <div className='flex items-center gap-4 text-sm'>
          {user && (
            <p className='max-sm:hidden font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded-full'>
              Hii, {user.name}
            </p>
          )}

          <button onClick={logoutUser} className='bg-blue-600 hover:bg-blue-700 text-white border-none px-4 sm:px-7 py-2 rounded-full active:scale-95 transition-all text-sm font-semibold shadow-md shadow-blue-100'>Logout</button>
        </div>
      </nav>
    </div>
  )
}

export default Navbar