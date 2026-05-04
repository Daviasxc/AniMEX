import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Sun, Snowflake, Leaf, Flower2 } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { animeAPI } from '../api/jikan';
import AnimeCard from '../components/anime/AnimeCard';
import SkeletonCard from '../components/common/SkeletonCard';

const SEASONS_ICONS = {
  spring: { icon: Flower2, color: '#FF9EC8', label: 'Spring' },
  summer: { icon: Sun, color: '#FFD700', label: 'Summer' },
  fall: { icon: Leaf, color: '#FF8C42', label: 'Fall' },
  winter: { icon: Snowflake, color: '#00D4FF', label: 'Winter' },
};

export default function SeasonalPage() {
  const [searchParams] = useSearchParams();
  const [showUpcoming, setShowUpcoming] = useState(searchParams.get('upcoming') === 'true');

  const { data: nowData, isLoading: loadingNow } = useQuery({
    queryKey: ['season-now-full'],
    queryFn: () => animeAPI.getSeasonNow(),
    staleTime: 10 * 60 * 1000,
    enabled: !showUpcoming,
  });

  const { data: upcomingData, isLoading: loadingUpcoming } = useQuery({
    queryKey: ['season-upcoming-full'],
    queryFn: () => animeAPI.getSeasonUpcoming(),
    staleTime: 10 * 60 * 1000,
    enabled: showUpcoming,
  });

  const loading = showUpcoming ? loadingUpcoming : loadingNow;
  const data = showUpcoming ? upcomingData : nowData;
  const animes = data?.data?.data || [];

  // Detect current season
  const month = new Date().getMonth();
  const seasonName = month < 3 ? 'winter' : month < 6 ? 'spring' : month < 9 ? 'summer' : 'fall';
  const seasonInfo = SEASONS_ICONS[seasonName];

  return (
    <div style={{ minHeight: '100vh', padding: '100px 2rem 4rem', maxWidth: '1400px', margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '10px' }}>
            <div style={{
              width: '52px', height: '52px', borderRadius: '14px',
              background: `${seasonInfo.color}20`, border: `1px solid ${seasonInfo.color}50`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <seasonInfo.icon size={26} style={{ color: seasonInfo.color }} />
            </div>
            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 900 }}>
                {showUpcoming ? 'Upcoming Season' : `${seasonInfo.label} Season`}
              </h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                {new Date().getFullYear()} · {animes.length} titles
              </p>
            </div>
          </div>

          {/* Toggle */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '1.5rem' }}>
            {[
              { id: false, label: '🌸 Current Season' },
              { id: true, label: '🔮 Upcoming' },
            ].map(({ id, label }) => (
              <button
                key={String(id)}
                onClick={() => setShowUpcoming(id)}
                style={{
                  padding: '10px 20px', borderRadius: '24px',
                  background: showUpcoming === id ? 'var(--accent-purple)' : 'var(--bg-card)',
                  border: `1px solid ${showUpcoming === id ? 'var(--accent-purple)' : 'var(--border-subtle)'}`,
                  color: showUpcoming === id ? 'white' : 'var(--text-secondary)',
                  cursor: 'pointer', fontFamily: 'var(--font-body)', fontWeight: 700,
                  fontSize: '0.875rem', transition: 'all 0.2s',
                  boxShadow: showUpcoming === id ? 'var(--glow-purple)' : 'none',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px' }}>
            {Array(20).fill(0).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px' }}>
            {animes.map((anime, i) => <AnimeCard key={anime.mal_id} anime={anime} index={i} />)}
          </div>
        )}
      </motion.div>
    </div>
  );
}
