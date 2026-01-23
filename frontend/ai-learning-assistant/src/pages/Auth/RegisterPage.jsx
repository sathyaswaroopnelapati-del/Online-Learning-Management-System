import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import authService from '../../services/authService';
import { BrainCircuit, Mail, Lock, ArrowRight, User } from 'lucide-react';
import toast from 'react-hot-toast';

const RegisterPage = () => {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(password.length < 6){
      setError("Password must be at least 6 characters long.")
      return 
    }

    setError('');
    setLoading(true);

    try {
      await authService.register(username, email, password);
      toast.success('Registration in successfully! Please Login.');
      navigate('/login')
    } catch(err) {
      setError(err.message || 'Failed to register. Please try again.');
      toast.error(err.message || 'Failed to register.');
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-slate-50 via-white to-slate-50">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[16px_16px] opacity-30" />
  
        <div className="relative w-full max-w-md px-6">
          <div className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-3xl shadow-xl shadow-slate-200/50 p-10">
  
            {/* Header */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-linear-to-br from-emerald-400 to-teal-500 shadow-lg shadow-emerald-500/25 mb-6">
                <BrainCircuit className="w-7 h-7 text-white" strokeWidth={2} />
              </div>
              <h1 className="text-2xl font-medium text-slate-900 mb-2">Create an account</h1>
              <p className="text-slate-500 text-sm">Start your AI-powered learning experience</p>
            </div>
  
          {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              <div className='space-y-2'>
                {/*username field */}
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide">
                  Username
                </label>
                <div className='relative group'>
                  <div className={`absolute inset-y-0 left-0 pl-4 flex items-senter pointer-events-none transition-colors duration-200 ${
                    focusedField === 'username'
                    ? "text-emerald-500"
                    : "text-slate-400"
                  }`}
                >
                  <User className="h-5 w-5 mt-3.5" strokeWidth={2} />
                </div>
                <input 
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onFocus={() => setFocusedField("username")}
                  onBlur={() => setFocusedField(null)}
                  className='w-full h-12 pl-12 pr-4 border-2 border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:border-emerald-500 focus:outline-none'
                  placeholder='Yourusername' />
                </div>
              </div>
  
              {/* Email */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 uppercase">Email</label>
                <div className="relative">
                  <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 ${focusedField === 'email' ? 'text-emerald-500' : 'text-slate-400'}`} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full h-12 pl-12 pr-4 border-2 border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:border-emerald-500 focus:outline-none"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
  
              {/* Password */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 uppercase">Password</label>
                <div className="relative">
                  <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 ${focusedField === 'password' ? 'text-emerald-500' : 'text-slate-400'}`} />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full h-12 pl-12 pr-4 border-2 border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:border-emerald-500 focus:outline-none"
                    placeholder="••••••••"
                  />
                </div>
              </div>
  
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-600 text-center">
                  {error}
                </div>
              )}
  
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={loading}
                className="w-full h-12 bg-linear-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl shadow-lg shadow-emerald-500/30 hover:from-emerald-600 transition"
              >
                {loading ? 'Creating Account...' : (
                  <span className="flex items-center justify-center gap-2">
                    Create account <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                )}
              </button>
  
            </form>
          </div>
  
          <p className="text-center mt-6 text-sm text-slate-600">
            Already have an account? <Link to="/login" className="text-emerald-600 font-semibold">Sign in</Link>
          </p>
        </div>
      </div>
    );
  };
  

export default RegisterPage