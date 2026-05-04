import { useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AnimeCard from './AnimeCard';
import SkeletonCard from '../common/SkeletonCard';

export default function AnimeRow({ title, animes, loading, seeMoreLink, accent = 'var(--accent-cyber)' }) {
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 280, behavior: 'smooth' });
    }
  };

  return (
    <div style={{ marginBottom: '3rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.2rem', padding: '0 2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '3px', height: '24px', background: accent, borderRadius: '2px', boxShadow: `0 0 10px ${accent}` }} />
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, letterSpacing: '1px', color: 'var(--text-primary)' }}>
            {title}
          </h2>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {seeMoreLink && (
            <button
              onClick={() => navigate(seeMoreLink)}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: 'pointer', color: accent, fontSize: '0.8rem', fontWeight: 700, fontFamily: 'var(--font-body)' }}
            >
              See All <ArrowRight size={14} />
            </button>
          )}
          <div style={{ display: 'flex', gap: '4px' }}>
            {[ChevronLeft, ChevronRight].map((Icon, i) => (
              <button
                key={i}
                onClick={() => scroll(i === 0 ? -1 : 1)}
                style={{
                  width: '32px', height: '32px', borderRadius: '8px',
                  background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text-secondary)', transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = accent; e.currentTarget.style.color = accent; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-subtle)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Container */}
      <div
        ref={scrollRef}
        style={{
          display: 'flex', gap: '16px',
          overflowX: 'auto', overflowY: 'visible',
          padding: '8px 2rem 8px',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        <style>{`.scroll-hide::-webkit-scrollbar { display: none; }`}</style>
        {loading
          ? Array(8).fill(0).map((_, i) => (
              <div key={i} style={{ minWidth: '160px', flex: '0 0 160px' }}>
                <SkeletonCard />
              </div>
            ))
          : animes?.map((anime, i) => (
              <div key={anime.mal_id} style={{ minWidth: '160px', flex: '0 0 160px' }}>
                <AnimeCard anime={anime} index={i} />
              </div>
            ))
        }
      </div>
    </div>
  );
}
