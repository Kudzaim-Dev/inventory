import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Card } from '../components/ui/index.js';
import { authService } from '../services/index.js';
import { useAuthStore } from '../store/index.js';
import { motion } from 'framer-motion';
import loginPhoto from '../../images/background.png';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authService.login(email, password);
      login(response.data.token, response.data.user);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `linear-gradient(rgba(6, 30, 58, 0.72), rgba(5, 34, 64, 0.72)), url(${loginPhoto})` }}
    >
      <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"></div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-md px-4 py-8"
      >
        <Card className="relative w-full rounded-[30px] border border-white/10 bg-slate-950/70 shadow-2xl shadow-slate-950/50 backdrop-blur-2xl ring-1 ring-white/10">
          <div className="mb-8 text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300/90 mb-4">Welcome back</p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-white">Login</h1>
            <p className="mt-2 text-sm text-slate-300/80">Enter your details to access the inventory dashboard</p>
          </div>

          {error && (
            <div className="mb-4 rounded-2xl border border-red-400/70 bg-red-500/10 p-3 text-sm text-red-100">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@inventory.com"
              required
              className="bg-white/5 text-white placeholder-slate-300/60 border-white/15 focus:border-cyan-300 focus:ring-cyan-300"
            />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="bg-white/5 text-white placeholder-slate-300/60 border-white/15 focus:border-cyan-300 focus:ring-cyan-300"
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-sm text-slate-300/80">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-white/20 bg-slate-900 text-cyan-400 focus:ring-cyan-300"
                />
                Remember me
              </label>
              <a href="#" className="text-cyan-300 hover:text-white transition-colors">
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              loading={loading}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-center text-sm text-slate-300/80">
            Don't have an account? <a href="#" className="text-cyan-300 hover:text-white">Register</a>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};
