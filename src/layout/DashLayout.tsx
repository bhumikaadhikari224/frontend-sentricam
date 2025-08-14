import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Bell, ChevronDown, LogOut, RefreshCcw, Settings, AlertCircle, MessageCircle, Video } from 'lucide-react';

const DashSidebar = ({ isMobile, isOpen, onClose }: { isMobile?: boolean; isOpen?: boolean; onClose?: () => void }) => {
  const navigate = useNavigate();
  // Sidebar for desktop or mobile (slide-out)
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-64 bg-gray-700 text-white flex-col py-8 px-6 min-h-screen h-full">
        <div className="mb-10">
          <h2 className="text-xl font-bold text-blue-200 mb-2"><a className='hover:cursor-pointer' onClick={() => navigate('/dashboard')}>Welcome Admin</a></h2>
        </div>
        <nav className="flex-1">
          <div className="mb-6">
            <div className="text-xs text-gray-400 mb-2 tracking-widest">HOME</div>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 cursor-pointer hover:text-blue-300" onClick={() => navigate('/active-alert')}>
                <AlertCircle className="w-5 h-5" /> Active Alert
              </li>
              <li className="flex items-center gap-3 cursor-pointer hover:text-blue-300" onClick={() => navigate('/incident-history')}>
                <MessageCircle className="w-5 h-5" /> Incident History
              </li>
              <li className="flex items-center gap-3 cursor-pointer hover:text-blue-300" onClick={() => navigate('/live-footage')}>
                <Video className="w-5 h-5" /> Live Footage
              </li>
            </ul>
          </div>
          <div className="mt-10">
            <div className="text-xs text-gray-400 mb-2 tracking-widest">OTHERS</div>
            <ul>
              <li className="flex items-center gap-3 cursor-pointer hover:text-blue-300" onClick={() => navigate('/settings-help')}>
                <Settings className="w-5 h-5" /> Settings & Help
              </li>
            </ul>
          </div>
        </nav>
      </aside>
      {/* Mobile sidebar (slide-out) */}
      {isMobile && isOpen && (
        <div className="fixed inset-0 z-40 flex">
          <div className="w-64 bg-gray-700 text-white flex flex-col py-8 px-6 min-h-screen shadow-lg animate-slideInLeft">
            <div className="mb-10 flex justify-between items-center">
              <h2 className="text-xl font-bold text-blue-200 mb-2"><a className='hover:cursor-pointer' onClick={() => {navigate('/dashboard'); onClose && onClose();}}>Welcome Admin</a></h2>
              <button className="text-white text-2xl font-bold" onClick={onClose}>&times;</button>
            </div>
            <nav className="flex-1">
              <div className="mb-6">
                <div className="text-xs text-gray-400 mb-2 tracking-widest">HOME</div>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 cursor-pointer hover:text-blue-300" onClick={() => {navigate('/active-alert'); onClose && onClose();}}>
                    <AlertCircle className="w-5 h-5" /> Active Alert
                  </li>
                  <li className="flex items-center gap-3 cursor-pointer hover:text-blue-300" onClick={() => {navigate('/incident-history'); onClose && onClose();}}>
                    <MessageCircle className="w-5 h-5" /> Incident History
                  </li>
                  <li className="flex items-center gap-3 cursor-pointer hover:text-blue-300" onClick={() => {navigate('/live-footage'); onClose && onClose();}}>
                    <Video className="w-5 h-5" /> Live Footage
                  </li>
                </ul>
              </div>
              <div className="mt-10">
                <div className="text-xs text-gray-400 mb-2 tracking-widest">OTHERS</div>
                <ul>
                  <li className="flex items-center gap-3 cursor-pointer hover:text-blue-300" onClick={() => {navigate('/settings-help'); onClose && onClose();}}>
                    <Settings className="w-5 h-5" /> Settings & Help
                  </li>
                </ul>
              </div>
            </nav>
          </div>
          {/* Overlay to close sidebar */}
          <div className="flex-1 bg-black bg-opacity-40" onClick={onClose}></div>
        </div>
      )}
    </>
  );
};

const DashBottomBar = () => (
  <div className="absolute bottom-4 right-8 flex flex-col items-center opacity-60">
    <img src="/images/main_image.png" alt="SentriCam Logo" className="w-16 h-16 object-contain" />
    <span className="text-xs text-gray-500">SentriCam</span>
  </div>
);

const DashLayout = ({ children }: { children: React.ReactNode }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Responsive: show hamburger on mobile, sidebar on desktop
  return (
    <div className="flex min-h-screen">
      {/* Sidebar for desktop, slide-out for mobile */}
      {/* Mobile sidebar (slide-out) - only on small screens */}
      <div className="md:hidden">
        <DashSidebar isMobile={true} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      </div>
      {/* Desktop sidebar - only on md+ screens */}
      <div className="hidden md:block">
        <DashSidebar />
      </div>
      <main className="flex-1 bg-white p-4 sm:p-8 relative">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-8">
          {/* Hamburger for mobile */}
          <button
            className="md:hidden mr-4 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-300"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <span className="block w-6 h-0.5 bg-gray-700 mb-1"></span>
            <span className="block w-6 h-0.5 bg-gray-700 mb-1"></span>
            <span className="block w-6 h-0.5 bg-gray-700"></span>
          </button>
          <div className="flex-1 flex justify-center">
            <input
              type="text"
              placeholder="Search"
              className="w-full max-w-xs sm:w-96 px-4 py-2 rounded bg-gray-100 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
          <div className="flex items-center gap-6">
            <Bell className="w-6 h-6 text-gray-600 cursor-pointer" />
            <div className="relative">
              <button
                className="flex items-center gap-2 text-gray-700 hover:text-blue-600 focus:outline-none"
                onClick={() => setProfileOpen((v) => !v)}
              >
                <User className="w-6 h-6" />
                <span className="hidden sm:inline">Admin</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-lg z-10">
                  <button className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2">
                    <RefreshCcw className="w-4 h-4" /> Switch User
                  </button>
                  <button className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2" onClick={() => { window.location.href = '/login'; }}>
                    <LogOut className="w-4 h-4" /> Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        {children}
        <DashBottomBar />
      </main>
    </div>
  );
};

export default DashLayout;
