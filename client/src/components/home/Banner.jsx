import React from 'react'

const Banner = () => {
  return (
    <div className="w-full bg-white/80 backdrop-blur-md border-b border-gray-100 py-2 sticky top-0 z-[100]">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-2 text-xs md:text-sm font-medium">
        <span className="bg-emerald-500 text-white px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">New</span>
        <p className="text-gray-600">
          <span className="font-bold text-gray-900">v2.0 is live!</span> Experience our brand new AI Syllabus Engine.
        </p>
      </div>
    </div>
  )
}

export default Banner