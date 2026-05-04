import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Flame, TrendingUp, Heart, Award } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { animeAPI } from '../api/jikan';
import AnimeCard from '../components/anime/AnimeCard';
import SkeletonCard from '../components/common/SkeletonCard';

const FILTERS = [
  { id: 'bypopularity', label: 'Most Popular', icon: TrendingUp, color: 'var(--accent-cyber)' },
  { id: 'airing', label: 'Now Airing', icon: Flame, color: 'var(--accent-mint)' },
  { id: 'favorite', label: 'Fan Favorites', icon: Heart, color: 'var(--accent-sakura)' },
  { id: 'byrank', label: 'Top Rated', icon: Award, color: 'var(--accent-gold)' },
];

export default function TrendingPage() {
  const [searchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState(searchParams.get('filter') || 'bypopularity');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ['trending', activeFilter, page],
    queryFn: () => animeAPI.getTopAnime(page, activeFilter),
    staleTime: 5 * 60 * 1000,
  });

  const animes = data?.data?.data || [];
  const pagination = data?.data?.pagination;
  const currentFilter = FILTERS.find(f => f.id === activeFilter);

  return (
    <div style={{ minHeight: '100vh', padding: '100px 2rem 4rem', maxWidth: '1400px', margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            {currentFilter && <currentFilter.icon size={28} style={{ color: currentFilter.color }} />}
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 900 }}>
              Trending Anime
            </h1>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Discover what the anime community is watching right now
          </p>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {FILTERS.map(f => (
            <button
              key={f.id}
              onClick={() => { setActiveFilter(f.id); setPage(1); }}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '10px 20px', borderRadius: '24px',
                background: activeFilter === f.id ? f.color : 'var(--bg-card)',
                border: `1px solid ${activeFilter === f.id ? f.color : 'var(--border-subtle)'}`,
                color: activeFilter === f.id ? 'var(--bg-void)' : 'var(--text-secondary)',
                cursor: 'pointer', fontFamily: 'var(--font-body)', fontWeight: 700,
                fontSize: '0.875rem', transition: 'all 0.2s',
                boxShadow: activeFilter === f.id ? `0 0 20px ${f.color}40` : 'none',
              }}
            >
              <f.icon size={14} />
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {isLoading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px' }}>
            {Array(24).fill(0).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px' }}>
              {animes.map((anime, i) => (
                <AnimeCard key={anime.mal_id} anime={anime} index={(page - 1) * 24 + i} showRank />
              ))}
            </div>

            {/* Pagination */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '2.5rem', flexWrap: 'wrap' }}>
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-ghost" style={{ padding: '8px 16px', opacity: page === 1 ? 0.4 : 1 }}>
                ← Previous
              </button>
              {Array.from({ length: Math.min(5, pagination?.last_visible_page || 5) }, (_, i) => {
                const p = Math.max(1, page - 2) + i;
                if (p > (pagination?.last_visible_page || 99)) return null;
                return (
                  <button key={p} onClick={() => setPage(p)} style={{
                    width: '40px', height: '40px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                    background: p === page ? currentFilter?.color || 'var(--accent-cyber)' : 'var(--bg-elevated)',
                    color: p === page ? 'var(--bg-void)' : 'var(--text-secondary)',
                    fontWeight: 700, fontFamily: 'var(--font-body)',
                  }}>{p}</button>
                );
              })}
              <button onClick={() => setPage(p => p + 1)} disabled={!pagination?.has_next_page} className="btn-ghost" style={{ padding: '8px 16px', opacity: !pagination?.has_next_page ? 0.4 : 1 }}>
                Next →
              </button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
