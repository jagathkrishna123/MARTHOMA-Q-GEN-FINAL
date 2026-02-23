import { User, FileText, Upload, FileStack, LogOut, MessageSquare, BellDot, NotebookPen, MessagesSquare, X } from 'lucide-react';
import { Bot } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  const menuItems = [
    { icon: FileText, label: 'Create Note', path: '/app' },
    { icon: Upload, label: 'Upload Syllabus', path: '/app/uploadfile' },
    { icon: FileStack, label: 'All Files', path: '/app/allfiles' },
    // { icon: NotebookPen, label: 'Text Editor', path: '/app/texteditor' },
    { icon: Bot, label: 'Chat Bot', path: '/app/chatbot' },
    { icon: MessageSquare, label: 'Feedbacks', path: '/app/feedbacks' },
    { icon: BellDot, label: 'Notification', path: '/app/notification' },
    { icon: MessagesSquare, label: 'FAQ', path: '/app/faq' },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={onClose}
        />
      )}

      <div className={`fixed left-0 top-0 h-screen w-56 bg-white text-white flex flex-col z-40 transition-transform duration-300 ease-in-out border-r border-gray-200
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>

        {/* User Profile */}
        <div className="p-6 border-b border-gray-100 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-lg text-gray-500 md:hidden"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-700 rounded-full flex items-center justify-center shrink-0">
              <User className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-sm text-blue-600 truncate">{user ? user.name : 'Guest'}</h3>
              <p className="text-xs text-gray-500 truncate">{user ? user.email : ''}</p>
            </div>
          </div>
        </div>

        {/* Menu */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item, index) => {
            const isActive =
              item.path === '/app'
                ? location.pathname === '/app'
                : location.pathname.startsWith(item.path);

            return (
              <Link
                key={index}
                to={item.path}
                onClick={() => {
                  if (window.innerWidth < 768) onClose();
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                    : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                  }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Sign Out */}
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={handleSignOut}
            type="button"
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors duration-200"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Sign Out</span>
          </button>
        </div>
      </div>
    </>
  );
}
