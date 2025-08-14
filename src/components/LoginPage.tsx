import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import AuthLayout from '../layout/AuthLayout';

const LoginPage = ({ onNavigate }: { onNavigate: (page: 'login' | 'register' | 'forgot' | 'dashboard') => void }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      setSuccess('');
      return;
    }
    if (email === 'Admin@che.edu.au' && password === 'Admin') {
      setError('');
      setSuccess('Login Successful');
      setTimeout(() => {
        onNavigate('dashboard');
      }, 1200);
    } else {
      setError('Credentials incorrect');
      setSuccess('');
    }
  };

  return (
<AuthLayout>
      <div className="bg-white rounded-lg shadow-lg p-8">
      <h1 className="text-2xl font-semibold text-gray-800 text-center mb-8">Sign In</h1>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full max-w-lg px-3 mt-2 py-2 text-lg bg-gray-200 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
            placeholder="Email"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full max-w-lg px-3 mt-2 py-2 text-lg bg-gray-200 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 pr-12"
              placeholder="Password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>
        <div className="flex justify-between items-center text-sm">
          {error && <span className="text-red-500">{error}</span>}
          {success && <span className="text-green-600">{success}</span>}
          <span className="text-blue-500 cursor-pointer hover:underline" onClick={() => onNavigate('forgot')}>FORGOT PASSWORD ?</span>
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-900 text-white py-3 rounded-lg font-medium hover:bg-indigo-800 transition-colors duration-200 mt-6"
        >
          LOGIN
        </button>
      </form>
            <div className="mb-6">
        <p className="text-sm text-gray-600 mb-2 mt-[10px]">
          New sign in?{' '}
          <span className="text-blue-500 cursor-pointer hover:underline" onClick={() => onNavigate('register')}>
            Sign up
          </span>
        </p>
      </div>
      <div className="flex justify-end mt-4">
        <span className="text-xs text-gray-400 flex items-center">
          <span className="mr-1">SentriCam</span>
        </span>
      </div>
    </div>
</AuthLayout>
  );
};

export default LoginPage;
