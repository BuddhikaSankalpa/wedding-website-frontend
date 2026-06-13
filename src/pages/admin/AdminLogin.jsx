import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Lock, User, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../lib/axios';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/admin/login', { username, password });
      login(res.data.token, res.data.admin);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-cream)' }}>
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col items-center justify-center p-12 relative overflow-hidden"
           style={{ background: 'linear-gradient(135deg, #1A1410 0%, #2D1F0F 100%)' }}>
        <div className="absolute top-20 right-20 w-48 h-48 rounded-full border opacity-20"
             style={{ borderColor: 'var(--color-gold)' }} />
        <div className="absolute bottom-20 left-10 w-32 h-32 rounded-full border opacity-10"
             style={{ borderColor: 'var(--color-gold)' }} />
        <div className="relative z-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <Heart className="w-8 h-8 fill-current" style={{ color: 'var(--color-gold)' }} />
            <span className="text-3xl font-bold text-white" style={{ fontFamily: 'var(--font-serif)' }}>
              Ceylon<span style={{ color: 'var(--color-gold)' }}>Weddings</span>
            </span>
          </div>
          <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
            Admin Portal
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-sans)' }}>
            Manage your vendor directory, track analytics, and grow your business from one powerful dashboard.
          </p>
          <div className="gold-divider w-24 mx-auto mt-8" />
          <div className="flex justify-center gap-8 mt-8">
            {[
              { label: 'Vendors', value: 'Manage' },
              { label: 'Analytics', value: 'Track' },
              { label: 'ROI', value: 'Prove' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-bold text-lg" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-gold-light)' }}>
                  {s.value}
                </p>
                <p className="text-xs uppercase tracking-wider mt-1" style={{ color: 'rgba(255,255,255,0.5)' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right login form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center justify-center gap-2 mb-10 lg:hidden">
            <Heart className="w-6 h-6 fill-current" style={{ color: 'var(--color-gold)' }} />
            <span className="text-2xl font-bold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
              Ceylon<span style={{ color: 'var(--color-gold)' }}>Weddings</span>
            </span>
          </div>

          <div className="mb-8">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 mx-auto"
                 style={{ background: 'var(--color-gold-pale)' }}>
              <Lock className="w-7 h-7" style={{ color: 'var(--color-gold)' }} />
            </div>
            <h1 className="text-3xl font-bold text-center mb-2" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
              Welcome Back
            </h1>
            <p className="text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
              Sign in to access your admin dashboard
            </p>
          </div>

          {error && (
            <div className="mb-5 p-4 rounded-xl text-sm font-medium"
                 style={{ background: '#FEE2E2', color: '#DC2626', border: '1px solid #FECACA' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--color-text-muted)' }} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  placeholder="Enter username"
                  className="input-elegant pl-10"
                  style={{ paddingLeft: '40px' }}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--color-text-muted)' }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter password"
                  className="input-elegant pl-10 pr-10"
                  style={{ paddingLeft: '40px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In to Dashboard'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
