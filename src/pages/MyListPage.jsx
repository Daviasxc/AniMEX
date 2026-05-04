import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookMarked, Trash2, Play, Search, Lock, LayoutGrid, List } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useListStore, useAuthStore, useUIStore } from '../store/useStore';
import AnimeCard from '../components/anime/AnimeCard';

export default function MyListPage() {
  const { myList, removeFromList } = useListStore();
  const { isAuthenticated } = useAuthStore();
  const { setAuthModalOpen, showNotification } = useUIStore();
  const navigate = useNavigate();
  const [view, setView] = useState('grid');
  const [query, setQuery] = useState('');

  if (!isAuthenticated) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '20px', padding: '2rem' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Lock size={36} color="var(--text-muted)" />
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, textAlign: 'center' }}>Sign in to see your list</h2>
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', maxWidth: '320px' }}>
          Create an account to save your favorite anime and track your progress
        </p>
        <button className="btn-primary" onClick={() => setAuthModalOpen(true, 'register')} style={{ fontSize: '1rem', padding: '14px 32px' }}>
          Get Started
        </button>
      </div>
    );
  }

  const filtered = myList.filter(a => a.title?.toLowerCase().includes(query.toLowerCase()));

  return (
    <div style={{ minHeight: '100vh', padding: '100px 2rem 4rem', maxWidth: '1400px', margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
              <BookMarked size={28} style={{ color: 'var(--accent-cyber)' }} />
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 900 }}>My List</h1>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              {myList.length} anime saved
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            {/* View toggle */}
            <div style={{ display: 'flex', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px', overflow: 'hidden' }}>
              {[{ id: 'grid', Icon: LayoutGrid }, { id: 'list', Icon: List }].map(({ id, Icon }) => (
                <button
                  key={id}
                  onClick={() => setView(id)}
                  style={{
                    padding: '8px 12px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
                    background: view === id ? 'var(--bg-elevated)' : 'transparent',
                    color: view === id ? 'var(--accent-cyber)' : 'var(--text-muted)',
                    transition: 'all 0.2s',
                  }}
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {myList.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '6rem 1rem' }}>
            <BookMarked size={64} style={{ color: 'var(--text-muted)', margin: '0 auto 20px' }} />
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '10px' }}>Your list is empty</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
              Browse anime and click the + button to add titles
            </p>
            <button className="btn-primary" onClick={() => navigate('/')} style={{ fontSize: '0.95rem', padding: '12px 28px' }}>
              Browse Anime
            </button>
          </div>
        ) : (
          <>
            {/* Search within list */}
            <div style={{ position: 'relative', marginBottom: '1.5rem', maxWidth: '400px' }}>
              <Search size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                className="input-field"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Filter your list..."
                style={{ paddingLeft: '40px', height: '44px' }}
              />
            </div>

            {/* Grid view */}
            {view === 'grid' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px' }}>
                <AnimatePresence>
                  {filtered.map((anime, i) => (
                    <motion.div key={anime.mal_id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} layout>
                      <AnimeCard anime={anime} index={i} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}

            {/* List view */}
            {view === 'list' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <AnimatePresence>
                  {filtered.map((anime, i) => (
                    <motion.div
                      key={anime.mal_id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: i * 0.03 }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '16px',
                        background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                        borderRadius: '12px', padding: '12px', cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,212,255,0.3)'; e.currentTarget.style.background = 'var(--bg-elevated)'; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-subtle)'; e.currentTarget.style.background = 'var(--bg-card)'; }}
                      onClick={() => navigate(`/anime/${anime.mal_id}`)}
                    >
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', minWidth: '28px' }}>
                        {i + 1}
                      </span>
                      <img
                        src={anime.images?.jpg?.image_url}
                        alt={anime.title}
                        style={{ width: '52px', height: '70px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0 }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {anime.title}
                        </h4>
                        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{anime.type}</span>
                          {anime.episodes && <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{anime.episodes} eps</span>}
                          {anime.score && <span style={{ fontSize: '0.78rem', color: 'var(--accent-gold)' }}>★ {anime.score}</span>}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={e => { e.stopPropagation(); navigate(`/anime/${anime.mal_id}`); }}
                          style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(255,59,110,0.15)', border: '1px solid rgba(255,59,110,0.3)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-sakura)', transition: 'all 0.2s' }}
                        >
                          <Play size={14} />
                        </button>
                        <button
                          onClick={e => { e.stopPropagation(); removeFromList(anime.mal_id); showNotification('Removed from list', 'error'); }}
                          style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(155,151,196,0.1)', border: '1px solid var(--border-subtle)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', transition: 'all 0.2s' }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}

            {filtered.length === 0 && query && (
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem' }}>
                No anime found matching "{query}"
              </p>
            )}
          </>
        )}
      </motion.div>
    </div>
  );
}
