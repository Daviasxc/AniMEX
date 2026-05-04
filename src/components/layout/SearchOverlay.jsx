import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUIStore } from '../../store/useStore';
import { animeAPI } from '../../api/jikan';

const POPULAR_SEARCHES = ['Attack on Titan', 'Demon Slayer', 'One Piece', 'Jujutsu Kaisen', 'Naruto', 'Death Note'];

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useUIStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const debounceRef = useRef(null);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!query.trim()) return;
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await animeAPI.searchAnime(query);
        setResults(res.data.data?.slice(0, 6) || []);
      } catch { setResults([]); }
      finally { setLoading(false); }
    }, 400);
  }, [query]);

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery('');
    setResults([]);
  };

  const handleSearch = (q) => {
    const term = q || query;
    if (!term.trim()) return;
    navigate(`/search?q=${encodeURIComponent(term)}`);
    closeSearch();
  };

  const handleAnimeClick = (anime) => {
    navigate(`/anime/${anime.mal_id}`);
    closeSearch();
  };

  const visibleResults = query.trim() ? results : [];

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="modal-overlay"
          onClick={closeSearch}
        >
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={e => e.stopPropagation()}
            style={{ width: '90%', maxWidth: '680px' }}
          >
            {/* Search Input */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '16px',
              background: 'var(--bg-card)', border: '1px solid var(--border-glow)',
              borderRadius: '16px', padding: '0 20px',
              boxShadow: 'var(--glow-cyber)',
            }}>
              <Search size={22} color="var(--accent-cyber)" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSearch()}
                placeholder="Search anime, genres, studios..."
                style={{
                  flex: 1, background: 'none', border: 'none', outline: 'none',
                  color: 'var(--text-primary)', fontSize: '1.1rem', fontFamily: 'var(--font-body)',
                  padding: '20px 0',
                }}
              />
              {query && (
                <button onClick={() => setQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                  <X size={18} />
                </button>
              )}
              <button
                onClick={closeSearch}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', marginLeft: '4px' }}
              >
                ESC
              </button>
            </div>

            {/* Results */}
            <div style={{ marginTop: '12px', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
              {loading && (
                <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  Searching...
                </div>
              )}
              {!loading && visibleResults.length > 0 && (
                <>
                  <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border-subtle)' }}>
                    <button
                      onClick={() => handleSearch()}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-cyber)', fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-body)' }}
                    >
                      <Search size={14} /> Show all results for "{query}"
                    </button>
                  </div>
                  {visibleResults.map(anime => (
                    <div
                      key={anime.mal_id}
                      onClick={() => handleAnimeClick(anime)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '14px',
                        padding: '12px 20px', cursor: 'pointer', borderBottom: '1px solid var(--border-subtle)',
                        transition: 'background 0.2s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-elevated)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'none'}
                    >
                      <img
                        src={anime.images?.jpg?.small_image_url}
                        style={{ width: '44px', height: '60px', objectFit: 'cover', borderRadius: '6px' }}
                        alt={anime.title}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {anime.title}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                          {anime.type} · {anime.episodes || '?'} eps · {anime.score ? `★ ${anime.score}` : 'N/A'}
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              )}
              {!loading && !visibleResults.length && (
                <div style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>
                    <TrendingUp size={14} /> Popular Searches
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {POPULAR_SEARCHES.map(term => (
                      <button
                        key={term}
                        onClick={() => { setQuery(term); handleSearch(term); }}
                        style={{
                          background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
                          color: 'var(--text-secondary)', borderRadius: '20px',
                          padding: '6px 14px', fontSize: '0.85rem', cursor: 'pointer',
                          fontFamily: 'var(--font-body)', fontWeight: 600, transition: 'all 0.2s',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent-cyber)'; e.currentTarget.style.color = 'var(--accent-cyber)'; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-subtle)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
