import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import AuthLayout from '../layout/AuthLayout';

const RegisterPage = ({ onNavigate }: { onNavigate: (page: 'login' | 'register' | 'forgot') => void }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [success, setSuccess] = useState('');

  const isInstituteEmail = (email: string) => {
    // Example: must end with @che.edu.au
    return /@che\.edu\.au$/i.test(email);
  };

  const hasSpecialChar = (password: string) => {
    return /[^A-Za-z0-9]/.test(password);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: string[] = [];
    if (!isInstituteEmail(email)) {
      newErrors.push('User Email must be from Institute');
    }
    if (!hasSpecialChar(password)) {
      newErrors.push('Password must contain at lease one Special Character');
    }
    if (password !== confirmPassword) {
      newErrors.push('Password Mismatch');
    }
    if (!email || !password || !confirmPassword) {
      newErrors.push('Please fill in all fields.');
    }
    setErrors(newErrors);
    if (newErrors.length === 0) {
      setSuccess('Registration successful!');
      // Registration logic here
    } else {
      setSuccess('');
    }
  };

  return (
    <AuthLayout>
    <div className="bg-white rounded-lg shadow-lg p-8">
      <h1 className="text-2xl font-semibold text-gray-800 text-center mb-8">Register</h1>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">User Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full max-w-lg px-3 py-2 mt-2 text-lg bg-gray-200 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
            placeholder="Enter Valid Email"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full max-w-lg px-3 py-2 mt-2 text-lg bg-gray-200 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 pr-12"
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
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
          <input
            type={showPassword ? 'text' : 'password'}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full max-w-lg px-3 py-2 mt-2    text-lg bg-gray-200 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
            placeholder="Confirm Password"
          />
        </div>
        <div className="text-sm mt-2">
          Already have account ?{' '}
          <span className="text-blue-500 cursor-pointer hover:underline" onClick={() => onNavigate('login')}>
            Login
          </span>
        </div>
        <div className="mt-2 space-y-1">
          {errors.map((err, idx) => (
            <div key={idx} className="text-red-500 text-sm">{err}</div>
          ))}
          {success && <div className="text-green-600 text-sm">{success}</div>}
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-900 text-white py-3 rounded-lg font-medium hover:bg-indigo-800 transition-colors duration-200 mt-6"
        >
          REGISTER
        </button>
      </form>
      <div className="flex justify-end mt-4">
        <span className="text-xs text-gray-400 flex items-center">
          <span className="mr-1">SentriCam</span>
        </span>
      </div>
    </div>
    </AuthLayout>
  );
};

export default RegisterPage;
