import React from 'react';

const AuthLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <div className="flex flex-1 flex-col md:flex-row">
      <div className="md:hidden w-full bg-gray-700 flex flex-col items-start justify-start py-4 pl-4">
        <img
          src="/images/main_image.png"
          alt="SentriCam Logo"
          className="w-14 h-14 object-contain mb-1"
        />
        <h2 className="text-blue-300 text-lg font-light tracking-wide ml-1">SentriCam</h2>
      </div>
      <div className="hidden md:flex w-1/5 bg-gray-700 flex-col items-center justify-center relative">
        <div className="text-center">
          <div className="mb-8">
            <img
              src="/images/main_image.png"
              alt="SentriCam Logo"
              className="w-70 h-70 px-5 object-contain mx-auto mb-4"
            />
          </div>
          <h2 className="text-blue-300 mt-[-10px] text-xl font-light tracking-wide">SentriCam</h2>
        </div>
      </div>
      <div className="flex-1 bg-gray-100 flex items-center justify-center">
        <div className="w-full max-w-lg px-2 sm:px-8" style={{ minHeight: '60vh' }}>
          {children}
          <div className="text-center mt-8">
            <div className="flex items-center justify-center space-x-2 text-gray-400 text-xs">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-gray-600 font-bold text-xs">©</span>
              </div>
              <span>2024</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="w-full h-20 bg-gray-700 flex items-center justify-center"></div>
  </div>
);

export default AuthLayout;
