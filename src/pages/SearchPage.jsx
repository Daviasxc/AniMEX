import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import { animeAPI } from '../api/jikan';
import AnimeCard from '../components/anime/AnimeCard';
import SkeletonCard from '../components/common/SkeletonCard';
import { GENRE_LIST } from '../utils/helpers';

const TYPES = ['', 'tv', 'movie', 'ova', 'special', 'ona', 'music'];
const STATUSES = ['', 'airing', 'complete', 'upcoming'];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [filters, setFilters] = useState({ type: '', genre: '', status: '' });
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const q = searchParams.get('q') || '';

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['search', q, filters, page],
    queryFn: () => animeAPI.searchAnime(q, page, filters.genre, filters.type),
    enabled: q.length > 0,
    staleTime: 2 * 60 * 1000,
  });

  const handleSearch = (e) => {
    e?.preventDefault();
    if (!query.trim()) return;
    setSearchParams({ q: query });
    setPage(1);
  };

  const animes = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  return (
    <div style={{ minHeight: '100vh', padding: '100px 2rem 4rem', maxWidth: '1400px', margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Search Header */}
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 900, marginBottom: '8px' }}>
            {q ? <>Results for "<span className="gradient-text-cyber">{q}</span>"</> : 'Search Anime'}
          </h1>
          {pagination && <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{pagination.items?.total?.toLocaleString() || '?'} results found</p>}
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch}>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '1.5rem' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                className="input-field"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search anime titles..."
                style={{ paddingLeft: '42px', height: '48px', fontSize: '1rem' }}
              />
            </div>
            <button type="submit" className="btn-primary" style={{ height: '48px', padding: '0 24px' }}>
              Search
            </button>
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              style={{
                height: '48px', padding: '0 16px',
                background: showFilters ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                border: `1px solid ${showFilters ? 'var(--accent-cyber)' : 'var(--border-subtle)'}`,
                borderRadius: '8px', cursor: 'pointer',
                color: showFilters ? 'var(--accent-cyber)' : 'var(--text-secondary)',
                display: 'flex', alignItems: 'center', gap: '8px',
                fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem',
                transition: 'all 0.2s',
              }}
            >
              <SlidersHorizontal size={16} /> Filters
            </button>
          </div>
        </form>

        {/* Filters */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
              borderRadius: '12px', padding: '1.5rem', marginBottom: '1.5rem',
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem',
            }}
          >
            {[
              { label: 'Type', key: 'type', options: TYPES },
              { label: 'Status', key: 'status', options: STATUSES },
            ].map(({ label, key, options }) => (
              <div key={key}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>{label}</label>
                <select
                  value={filters[key]}
                  onChange={e => setFilters(f => ({ ...f, [key]: e.target.value }))}
                  className="input-field"
                  style={{ padding: '10px 14px' }}
                >
                  {options.map(o => <option key={o} value={o} style={{ background: 'var(--bg-deep)' }}>{o ? o.toUpperCase() : `All ${label}s`}</option>)}
                </select>
              </div>
            ))}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>Genre</label>
              <select
                value={filters.genre}
                onChange={e => setFilters(f => ({ ...f, genre: e.target.value }))}
                className="input-field"
                style={{ padding: '10px 14px' }}
              >
                <option value="" style={{ background: 'var(--bg-deep)' }}>All Genres</option>
                {GENRE_LIST.map(g => <option key={g.id} value={g.id} style={{ background: 'var(--bg-deep)' }}>{g.name}</option>)}
              </select>
            </div>
          </motion.div>
        )}

        {/* Genre Tags (quick filter) */}
        {!q && (
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem' }}>Browse by Genre</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '2rem' }}>
              {GENRE_LIST.map(g => (
                <button
                  key={g.id}
                  onClick={() => { setFilters(f => ({ ...f, genre: String(g.id) })); setSearchParams({ q: g.name }); setQuery(g.name); }}
                  style={{
                    padding: '8px 18px', borderRadius: '20px',
                    background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                    color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.875rem',
                    fontFamily: 'var(--font-body)', fontWeight: 700, transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent-cyber)'; e.currentTarget.style.color = 'var(--accent-cyber)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-subtle)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                >
                  {g.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results Grid */}
        {isLoading || isFetching ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px' }}>
            {Array(12).fill(0).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : animes.length > 0 ? (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px' }}>
              {animes.map((anime, i) => <AnimeCard key={anime.mal_id} anime={anime} index={i} />)}
            </div>

            {/* Pagination */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '2rem' }}>
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-ghost" style={{ padding: '8px 16px', opacity: page === 1 ? 0.4 : 1 }}>
                Previous
              </button>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                {[page - 1, page, page + 1].filter(p => p > 0 && p <= (pagination?.last_visible_page || 99)).map(p => (
                  <button key={p} onClick={() => setPage(p)} style={{
                    width: '36px', height: '36px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                    background: p === page ? 'var(--accent-cyber)' : 'var(--bg-elevated)',
                    color: p === page ? 'var(--bg-void)' : 'var(--text-secondary)',
                    fontWeight: 700, fontFamily: 'var(--font-body)', fontSize: '0.875rem',
                  }}>{p}</button>
                ))}
              </div>
              <button onClick={() => setPage(p => p + 1)} disabled={!pagination?.has_next_page} className="btn-ghost" style={{ padding: '8px 16px', opacity: !pagination?.has_next_page ? 0.4 : 1 }}>
                Next
              </button>
            </div>
          </>
        ) : q ? (
          <div style={{ textAlign: 'center', padding: '5rem 1rem' }}>
            <Search size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 16px' }} />
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: '8px' }}>No results found</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Try different keywords or filters</p>
          </div>
        ) : null}
      </motion.div>
    </div>
  );
}
