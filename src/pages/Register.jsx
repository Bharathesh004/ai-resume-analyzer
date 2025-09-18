import React, { useState } from 'react';
import { Sparkles, Mail, Lock, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      register(email, password);
      setSuccess('Registered! You can now login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#27e3e3] to-[#aef7f7] pt-24 pb-16">
      <div className="max-w-md mx-auto px-4">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/70 text-black px-4 py-1 rounded-full text-sm font-medium shadow-sm">
            <Sparkles className="w-4 h-4" /> Create your account
          </div>
          <h1 className="mt-4 text-3xl font-extrabold text-black tracking-tight">Register</h1>
          <p className="mt-1 text-black/70">Demo-only, stored locally in your browser.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-6 space-y-4 border border-white/60">
          <div>
            <label className="block text-sm font-medium text-black mb-2">Email</label>
            <div className="flex items-center gap-2 p-3 border border-gray-200 rounded-xl focus-within:ring-2 focus-within:ring-[#27e3e3]">
              <Mail className="w-4 h-4 text-black/60" />
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">Password</label>
            <div className="flex items-center gap-2 p-3 border border-gray-200 rounded-xl focus-within:ring-2 focus-within:ring-[#27e3e3]">
              <Lock className="w-4 h-4 text-black/60" />
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">Confirm Password</label>
            <div className="flex items-center gap-2 p-3 border border-gray-200 rounded-xl focus-within:ring-2 focus-within:ring-[#27e3e3]">
              <Lock className="w-4 h-4 text-black/60" />
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full outline-none"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
            </div>
          </div>

          {error && <div className="p-3 rounded-md bg-red-50 text-red-700 text-sm">{error}</div>}
          {success && <div className="p-3 rounded-md bg-green-50 text-green-700 text-sm">{success}</div>}

          <button type="submit" disabled={loading} className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-black text-white disabled:opacity-50">
            <UserPlus className="w-4 h-4" /> {loading ? 'Creating…' : 'Register'}
          </button>

          <div className="text-center text-sm text-black/70">Already have an account? <a href="/login" className="underline">Login</a></div>
        </form>
      </div>
    </div>
  );
};

export default Register;


