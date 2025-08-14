import React, { useState } from 'react';
import AuthLayout from '../layout/AuthLayout';

const ForgotPasswordPage = ({ onNavigate }: { onNavigate: (page: 'login' | 'register' | 'forgot') => void }) => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your email.');
      setMessage('');
      return;
    }
    setError('');
    setMessage('If this email is registered, a reset link will be sent.');
    // Password reset logic here
  };

  return (
    <AuthLayout>
    <div className="bg-white rounded-lg shadow-lg p-8">
      <h1 className="text-2xl font-semibold text-gray-800 text-center mb-8">Forgot Password</h1>
      <div className="mb-6">
        <p className="text-sm text-gray-600 mb-2">
          Remembered your password?{' '}
          <span className="text-blue-500 cursor-pointer hover:underline" onClick={() => onNavigate('login')}>
            Sign in
          </span>
        </p>
      </div>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-gray-200 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
            placeholder="Email"
          />
        </div>
        <div className="flex justify-between items-center text-sm">
          {error && <span className="text-red-500">{error}</span>}
          {message && <span className="text-green-600">{message}</span>}
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-900 text-white py-3 rounded-lg font-medium hover:bg-indigo-800 transition-colors duration-200 mt-6"
        >
          SEND RESET LINK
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

export default ForgotPasswordPage;
