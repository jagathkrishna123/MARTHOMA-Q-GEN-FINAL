import React from 'react';
import { useNavigate } from "react-router-dom";

const DemoPage = () => {

  const navigate = useNavigate();

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-gray-800 to-slate-900 relative overflow-hidden">

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 backdrop-blur-md bg-white/10 border border-white/20 text-white px-5 py-2 rounded-full shadow-lg hover:bg-white/20 transition duration-300"
      >
        ← Back
      </button>

      {/* Video Card */}
      <div className="w-[92%] md:w-[75%] lg:w-[55%] rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)] p-4">

        {/* Title Bar */}
        <div className="flex items-center justify-between px-3 py-2 mb-3">
          <h2 className="text-white text-lg font-semibold">
            Demo Preview
          </h2>

          <div className="flex gap-2">
            <span className="w-3 h-3 bg-red-500 rounded-full"></span>
            <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          </div>
        </div>

        {/* Video */}
        <div className="aspect-video bg-black rounded-2xl overflow-hidden flex items-center justify-center">
          <video
            className="w-full h-full object-contain"
            src="/demo.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
        </div>

      </div>

    </div>
  );
};

export default DemoPage;