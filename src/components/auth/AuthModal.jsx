import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Eye, EyeOff, Play } from 'lucide-react';
import { useAuthStore, useUIStore } from '../../store/useStore';

export default function AuthModal() {
  const { authModalOpen, authMode, setAuthModalOpen, showNotification } = useUIStore();
  const { login } = useAuthStore();
  const [mode, setMode] = useState(authMode);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) { setError('Please fill all fields'); return; }
    if (mode === 'register' && !form.username) { setError('Username required'); return; }
    if (form.password.length < 6) { setError('Password must be 6+ characters'); return; }
    
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    
    const userData = {
      id: Date.now(),
      username: form.username || form.email.split('@')[0],
      email: form.email,
      avatar: null,
      joinedAt: new Date().toISOString(),
    };
    login(userData);
    showNotification(mode === 'login' ? `Welcome back, ${userData.username}!` : `Welcome to AniMEX, ${userData.username}!`);
    setAuthModalOpen(false);
    setLoading(false);
    setForm({ username: '', email: '', password: '' });
  };

  return (
    <AnimatePresence>
      {authModalOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay" onClick={() => setAuthModalOpen(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={e => e.stopPropagation()}
            style={{
              width: '90%', maxWidth: '420px',
              background: 'var(--bg-card)',
              borderRadius: '20px', overflow: 'hidden',
              border: '1px solid var(--border-subtle)',
              boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
            }}
          >
            {/* Top gradient bar */}
            <div className="animated-border" style={{ height: '3px', width: '100%' }} />
            
            <div style={{ padding: '2.5rem' }}>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <div style={{ width: '28px', height: '28px', background: 'linear-gradient(135deg, var(--accent-sakura), var(--accent-purple))', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Play size={14} fill="white" color="white" />
                    </div>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 900 }}>
                      <span className="gradient-text-sakura">ANI</span><span style={{ color: 'var(--accent-cyber)' }}>MEX</span>
                    </span>
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '4px' }}>
                    {mode === 'login' ? 'Welcome Back' : 'Join AniMEX'}
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    {mode === 'login' ? 'Sign in to your account' : 'Create your free account'}
                  </p>
                </div>
                <button onClick={() => setAuthModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px' }}>
                  <X size={20} />
                </button>
              </div>

              {/* Tab switcher */}
              <div style={{ display: 'flex', background: 'var(--bg-surface)', borderRadius: '10px', padding: '4px', marginBottom: '1.5rem' }}>
                {['login', 'register'].map(m => (
                  <button
                    key={m}
                    onClick={() => { setMode(m); setError(''); }}
                    style={{
                      flex: 1, padding: '10px', border: 'none', borderRadius: '8px', cursor: 'pointer',
                      fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.875rem',
                      transition: 'all 0.2s',
                      background: mode === m ? 'var(--bg-elevated)' : 'transparent',
                      color: mode === m ? 'var(--text-primary)' : 'var(--text-muted)',
                      boxShadow: mode === m ? '0 2px 8px rgba(0,0,0,0.3)' : 'none',
                    }}
                  >
                    {m === 'login' ? 'Sign In' : 'Sign Up'}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit}>
                {mode === 'register' && (
                  <div style={{ marginBottom: '1rem', position: 'relative' }}>
                    <User size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                      className="input-field"
                      placeholder="Username"
                      value={form.username}
                      onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                      style={{ paddingLeft: '42px' }}
                    />
                  </div>
                )}
                <div style={{ marginBottom: '1rem', position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    className="input-field"
                    type="email"
                    placeholder="Email address"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    style={{ paddingLeft: '42px' }}
                  />
                </div>
                <div style={{ marginBottom: '1.5rem', position: 'relative' }}>
                  <Lock size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    className="input-field"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={form.password}
                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                    style={{ paddingLeft: '42px', paddingRight: '42px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {error && <p style={{ color: 'var(--accent-sakura)', fontSize: '0.85rem', marginBottom: '1rem', fontWeight: 600 }}>{error}</p>}

                <button
                  type="submit"
                  className="btn-primary"
                  disabled={loading}
                  style={{ width: '100%', fontSize: '1rem', padding: '14px', opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
                >
                  {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
                </button>
              </form>

              <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
                <button
                  onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-cyber)', fontWeight: 700, fontFamily: 'var(--font-body)', fontSize: '0.8rem' }}
                >
                  {mode === 'login' ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
