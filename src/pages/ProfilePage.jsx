import { useState } from 'react';
import { motion } from 'framer-motion';
import { Edit2, Save, BookMarked, Clock, Play, Calendar } from 'lucide-react';
import { useAuthStore, useListStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';

export default function ProfilePage() {
  const { user, isAuthenticated, updateUser } = useAuthStore();
  const { myList, watchHistory, continueWatching } = useListStore();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [username, setUsername] = useState(user?.username || '');

  if (!isAuthenticated) {
    navigate('/');
    return null;
  }

  const stats = [
    { label: 'My List', value: myList.length, icon: BookMarked, color: 'var(--accent-cyber)' },
    { label: 'Watched', value: watchHistory.length, icon: Clock, color: 'var(--accent-mint)' },
    { label: 'Watching', value: continueWatching.length, icon: Play, color: 'var(--accent-sakura)' },
    { label: 'Member Since', value: new Date(user?.joinedAt).toLocaleDateString('en', { month: 'short', year: 'numeric' }), icon: Calendar, color: 'var(--accent-gold)' },
  ];

  const handleSave = () => {
    if (username.trim()) {
      updateUser({ username: username.trim() });
      setEditing(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', padding: '100px 2rem 4rem', maxWidth: '900px', margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Profile Card */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '20px', padding: '2.5rem', marginBottom: '2rem', position: 'relative', overflow: 'hidden' }}>
          {/* Background gradient */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '120px', background: 'linear-gradient(135deg, rgba(255,59,110,0.15), rgba(155,93,229,0.15), rgba(0,212,255,0.15))' }} />

          <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', gap: '1.5rem', flexWrap: 'wrap' }}>
            {/* Avatar */}
            <div style={{
              width: '96px', height: '96px', borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--accent-sakura), var(--accent-purple))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '2.5rem', fontWeight: 700, color: 'white',
              border: '4px solid var(--bg-card)', boxShadow: 'var(--glow-sakura)',
            }}>
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <div style={{ flex: 1 }}>
              {editing ? (
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
                  <input
                    className="input-field"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    style={{ maxWidth: '250px', height: '40px', padding: '8px 12px', fontSize: '1.1rem', fontWeight: 700 }}
                    autoFocus
                  />
                  <button onClick={handleSave} className="btn-primary" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Save size={14} /> Save
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                  <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700 }}>{user?.username}</h1>
                  <button
                    onClick={() => setEditing(true)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', padding: '4px' }}
                  >
                    <Edit2 size={15} />
                  </button>
                </div>
              )}
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px', marginBottom: '2rem' }}>
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div key={label} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '14px', padding: '1.2rem', textAlign: 'center' }}>
              <Icon size={22} style={{ color, margin: '0 auto 8px' }} />
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.3rem', fontWeight: 700, color, marginBottom: '4px' }}>{value}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Watch History */}
        {watchHistory.length > 0 && (
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '1.5rem' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={18} color="var(--accent-mint)" /> Watch History
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {watchHistory.slice(0, 8).map(anime => (
                <div
                  key={anime.mal_id}
                  onClick={() => navigate(`/anime/${anime.mal_id}`)}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-elevated)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'none'}
                >
                  <img src={anime.images?.jpg?.small_image_url} alt={anime.title} style={{ width: '38px', height: '52px', objectFit: 'cover', borderRadius: '5px' }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{anime.title}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(anime.watchedAt).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
