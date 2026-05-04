import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Star, Plus, Check, Play } from 'lucide-react';
import { useListStore, useAuthStore, useUIStore } from '../../store/useStore';
import { getGenreClass } from '../../utils/helpers';

export default function AnimeCard({ anime, index = 0, showRank = false }) {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();
  const { addToList, removeFromList, isInList } = useListStore();
  const { isAuthenticated } = useAuthStore();
  const { setAuthModalOpen, showNotification } = useUIStore();
  const inList = isInList(anime.mal_id);

  const handleListToggle = (e) => {
    e.stopPropagation();
    if (!isAuthenticated) { setAuthModalOpen(true); return; }
    if (inList) {
      removeFromList(anime.mal_id);
      showNotification('Removed from My List', 'error');
    } else {
      addToList(anime);
      showNotification('Added to My List!');
    }
  };

  const mainGenre = anime.genres?.[0]?.name;
  const img = anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: (index % 8) * 0.05 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/anime/${anime.mal_id}`)}
      style={{
        position: 'relative', borderRadius: '12px', overflow: 'hidden',
        cursor: 'pointer', background: 'var(--bg-surface)',
        transform: hovered ? 'translateY(-6px) scale(1.02)' : 'translateY(0) scale(1)',
        transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease',
        boxShadow: hovered ? '0 20px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,212,255,0.2)' : '0 4px 12px rgba(0,0,0,0.3)',
      }}
    >
      {/* Rank Badge */}
      {showRank && (
        <div style={{
          position: 'absolute', top: '8px', left: '8px', zIndex: 10,
          background: 'rgba(3,2,10,0.8)', backdropFilter: 'blur(8px)',
          borderRadius: '6px', padding: '2px 8px',
          fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700,
          color: index < 3 ? 'var(--accent-gold)' : 'var(--text-secondary)',
        }}>
          #{index + 1}
        </div>
      )}

      {/* Image */}
      <div style={{ position: 'relative', paddingTop: '140%', overflow: 'hidden', background: 'var(--bg-elevated)' }}>
        <img
          src={img}
          alt={anime.title}
          loading="lazy"
          style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            objectFit: 'cover',
            transform: hovered ? 'scale(1.08)' : 'scale(1)',
            transition: 'transform 0.5s ease',
          }}
          onError={e => { e.target.style.display = 'none'; }}
        />

        {/* Overlay on hover */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(3,2,10,0.95) 0%, rgba(3,2,10,0.4) 50%, transparent 100%)',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.3s ease',
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '12px',
        }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
            <button
              style={{
                flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                background: 'var(--accent-sakura)', color: 'white', border: 'none',
                borderRadius: '8px', padding: '8px', cursor: 'pointer',
                fontSize: '0.8rem', fontWeight: 700, fontFamily: 'var(--font-body)',
              }}
            >
              <Play size={14} fill="white" /> Watch
            </button>
            <button
              onClick={handleListToggle}
              style={{
                width: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: inList ? 'rgba(0,245,160,0.2)' : 'rgba(155,151,196,0.2)',
                border: `1px solid ${inList ? 'var(--accent-mint)' : 'var(--border-subtle)'}`,
                borderRadius: '8px', cursor: 'pointer',
                color: inList ? 'var(--accent-mint)' : 'var(--text-secondary)',
              }}
            >
              {inList ? <Check size={14} /> : <Plus size={14} />}
            </button>
          </div>
        </div>

        {/* Score badge */}
        {anime.score && (
          <div style={{
            position: 'absolute', top: '8px', right: '8px',
            background: 'rgba(3,2,10,0.85)', backdropFilter: 'blur(8px)',
            borderRadius: '6px', padding: '3px 8px',
            display: 'flex', alignItems: 'center', gap: '4px',
          }}>
            <Star size={11} fill="var(--accent-gold)" color="var(--accent-gold)" />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
              {anime.score.toFixed(1)}
            </span>
          </div>
        )}

        {/* Airing badge */}
        {anime.airing && (
          <div style={{
            position: 'absolute', bottom: '8px', left: '8px',
            display: 'flex', alignItems: 'center', gap: '4px',
            background: 'rgba(0,245,160,0.15)', border: '1px solid var(--accent-mint)',
            borderRadius: '4px', padding: '2px 6px', opacity: hovered ? 0 : 1, transition: 'opacity 0.3s',
          }}>
            <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--accent-mint)' }} className="pulse-glow" />
            <span style={{ fontSize: '0.65rem', color: 'var(--accent-mint)', fontWeight: 700, letterSpacing: '0.5px' }}>AIRING</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: '12px 10px' }}>
        <h3 style={{
          fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)',
          marginBottom: '6px', lineHeight: 1.3,
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>
          {anime.title}
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          {mainGenre && (
            <span className={`tag ${getGenreClass(mainGenre)}`}>{mainGenre}</span>
          )}
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            {anime.type} · {anime.episodes ? `${anime.episodes} ep` : '?'}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
