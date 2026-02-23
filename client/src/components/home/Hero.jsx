import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../Logo";

const Hero = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <>
      <div className="min-h-screen relative bg-[#f9fafb] font-outfit overflow-hidden pb-20">
        {/* Modern Dot Grid Background */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.4]"
          style={{ backgroundImage: 'radial-gradient(#e5e7eb 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}>
        </div>

        {/* Global Nav - Simplified like the reference */}
        <nav className="relative z-50 flex items-center justify-between py-6 px-6 md:px-16 lg:px-24">
          <Link to="/" className="flex items-center gap-2 group">
            <Logo className="w-8 h-8" />
            <span className="text-xl font-black tracking-tight text-gray-900">Chodyam<span className="text-emerald-500">.Ai</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-500">
            {["Features", "Solutions", "Resources", "Pricing"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-gray-900 transition-colors">{item}</a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link to="/login?state=login" className="text-sm font-bold text-gray-600 hover:text-gray-900 px-4 py-2 transition-colors">Sign in</Link>
            <Link to="/login?state=register" className="bg-white border border-gray-200 px-6 py-2.5 rounded-xl text-sm font-black shadow-sm hover:bg-gray-50 transition-all active:scale-95">
              Get Started
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-gray-600"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            </button>
          </div>
        </nav>

        {/* Mobile menu overlay */}
        {menuOpen && (
          <div className="fixed inset-0 z-[60] bg-white flex flex-col p-10 gap-8 text-2xl font-black md:hidden animate-in slide-in-from-top duration-300">
            <button onClick={() => setMenuOpen(false)} className="self-end text-gray-400">✕</button>
            {["Features", "Solutions", "Resources", "Pricing"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
            ))}
            <Link to="/login?state=register" className="mt-4 bg-emerald-600 text-white py-4 rounded-2xl text-center">Get Started</Link>
          </div>
        )}

        {/* Main Hero Content */}
        <div className="relative flex flex-col items-center justify-center pt-24 pb-12 px-6 text-center">
          {/* Centered Floating Logo Icon */}
          <div className="w-20 h-20 bg-white rounded-3xl shadow-2xl flex items-center justify-center mb-12 animate-float relative z-10 p-4 border border-gray-50">
            <Logo className="w-full h-full" />
          </div>

          <h1 className="max-w-4xl text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-gray-900 leading-[1.05] animate-scale-in">
            Study, plan, and <br className="hidden md:block" />
            <span className="text-gray-400">ace your exams.</span>
          </h1>

          <p className="mt-10 text-lg md:text-xl text-gray-500 font-medium max-w-xl leading-relaxed">
            Efficiently transform your syllabus into intelligence and boost your academic score instantly.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 relative z-20">
            <Link to="/login?state=register" className="px-10 py-5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95">
              Join Now for Free
            </Link>
            <button onClick={() => navigate("/demovideo")} className="px-10 py-5 bg-white border border-gray-100 text-gray-700 rounded-2xl font-black text-lg shadow-sm hover:bg-gray-50 transition-all hover:scale-105 active:scale-95">
              Visual Demo
            </button>
          </div>

          {/* Floating Decorative Elements (Card Mockups) */}
          {/* Top Left: Note Sticky */}
          <div className="hidden lg:block absolute top-[10%] left-[10%] w-56 p-6 bg-[#FEF9C3] -rotate-2 shadow-2xl rounded-sm animate-float-slow">
            <div className="size-2 bg-gray-300 rounded-full mb-4"></div>
            <p className="text-left font-handwriting text-gray-700 text-sm leading-6">
              Summarize the core concepts of Quantum Mechanics for the semester exam.
            </p>
          </div>

          {/* Top Right: Reminders/Tasks */}
          <div className="hidden xl:block absolute top-[12%] right-[10%] w-64 bg-white p-5 rounded-3xl shadow-2xl border border-gray-50 rotate-3 animate-float-reverse">
            <div className="flex items-center gap-3 mb-4">
              <div className="size-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-500">⏰</div>
              <span className="font-bold text-sm text-gray-900">Task Alert</span>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-xl flex items-center justify-between">
                <span className="text-xs font-bold text-gray-600">History Notes</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">Ready</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl flex items-center justify-between opacity-50">
                <span className="text-xs font-bold text-gray-600">Physics Q&A</span>
                <span className="text-[10px] bg-gray-200 text-gray-500 px-2 py-0.5 rounded">Queued</span>
              </div>
            </div>
          </div>

          {/* Bottom Left: Progress Card */}
          <div className="hidden lg:block absolute bottom-[5%] left-[8%] w-72 bg-white p-6 rounded-[32px] shadow-2xl border border-gray-50 -rotate-3 animate-float-reverse">
            <p className="text-left font-bold text-gray-900 mb-4">Academic Progress</p>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-[11px] font-bold text-gray-500 mb-2">
                  <span>Course Prep</span>
                  <span className="text-emerald-600">85%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="w-[85%] h-full bg-emerald-500 rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] font-bold text-gray-500 mb-2">
                  <span>Exam Ready</span>
                  <span className="text-blue-600">62%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="w-[62%] h-full bg-blue-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Right: Integrations/Logo Stack */}
          <div className="hidden xl:block absolute bottom-[8%] right-[8%] w-64 bg-white p-6 rounded-[32px] shadow-2xl border border-gray-50 rotate-2 animate-float">
            <p className="text-left font-bold text-gray-900 mb-6 text-sm">200+ Syllabus Formats</p>
            <div className="grid grid-cols-3 gap-3">
              {['📄', '📚', '📑', '🖋️', '🔍', '⚙️'].map((emoji, i) => (
                <div key={i} className="aspect-square bg-gray-50 rounded-2xl flex items-center justify-center text-xl shadow-inner border border-gray-100/50">
                  {emoji}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&family=Gochi+Hand&display=swap');

          .font-outfit { font-family: 'Outfit', sans-serif; }
          .font-handwriting { font-family: 'Gochi Hand', cursive; }

          @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0); }
            50% { transform: translateY(-20px) rotate(1deg); }
          }
          .animate-float { animation: float 6s ease-in-out infinite; }

          @keyframes float-slow {
            0%, 100% { transform: translateY(0) rotate(-2deg); }
            50% { transform: translateY(-15px) rotate(-1deg); }
          }
          .animate-float-slow { animation: float-slow 8s ease-in-out infinite; }

          @keyframes float-reverse {
            0%, 100% { transform: translateY(0) rotate(3deg); }
            50% { transform: translateY(-25px) rotate(2deg); }
          }
          .animate-float-reverse { animation: float-reverse 7s ease-in-out infinite; }

          @keyframes scale-in {
            from { transform: scale(0.95); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }
          .animate-scale-in { animation: scale-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        `}
      </style>
    </>
  );
};

export default Hero;
