import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Plus, Check, Info, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useListStore, useAuthStore, useUIStore } from '../../store/useStore';
import { getGenreClass } from '../../utils/helpers';

const HERO_PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 23 + 17) % 100}%`,
  size: `${(i % 3) + 1}px`,
  duration: `${2 + (i % 4) * 0.6}s`,
  delay: `${(i % 5) * 0.35}s`,
}));

export default function HeroSection({ animes }) {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();
  const { addToList, removeFromList, isInList } = useListStore();
  const { isAuthenticated } = useAuthStore();
  const { setAuthModalOpen, showNotification } = useUIStore();

  useEffect(() => {
    if (!animes?.length) return;
    const timer = setInterval(() => setCurrent(c => (c + 1) % Math.min(animes.length, 5)), 6000);
    return () => clearInterval(timer);
  }, [animes]);

  if (!animes?.length) return null;

  const anime = animes[current];
  const inList = isInList(anime?.mal_id);

  const handleList = () => {
    if (!isAuthenticated) { setAuthModalOpen(true); return; }
    if (inList) { removeFromList(anime.mal_id); showNotification('Removed from My List', 'error'); }
    else { addToList(anime); showNotification('Added to My List!'); }
  };

  const hero = animes.slice(0, 5);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh', minHeight: '600px', overflow: 'hidden' }}>
      {/* Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${anime?.images?.jpg?.large_image_url})`,
            backgroundSize: 'cover', backgroundPosition: 'center top',
            filter: 'brightness(0.35)',
          }}
        />
      </AnimatePresence>

      {/* Gradient overlays */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(3,2,10,0.95) 0%, rgba(3,2,10,0.6) 50%, transparent 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--bg-void) 0%, transparent 40%)' }} />

      {/* Animated particles */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {HERO_PARTICLES.map((particle, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              borderRadius: '50%',
              background: i % 3 === 0 ? 'var(--accent-sakura)' : i % 3 === 1 ? 'var(--accent-cyber)' : 'var(--accent-purple)',
              animation: `twinkle ${particle.duration} ${particle.delay} ease-in-out infinite`,
              opacity: 0,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', padding: '0 5%', paddingTop: '80px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.5 }}
            style={{ maxWidth: '600px' }}
          >
            {/* Episode status */}
            {anime?.airing && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}
              >
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-mint)' }} className="pulse-glow" />
                <span style={{ color: 'var(--accent-mint)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>
                  Now Airing
                </span>
              </motion.div>
            )}

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              style={{
                fontFamily: 'var(--font-display)', fontWeight: 900,
                fontSize: 'clamp(1.8rem, 4vw, 3.2rem)',
                lineHeight: 1.1, marginBottom: '1rem',
                textShadow: '0 2px 20px rgba(0,0,0,0.5)',
              }}
            >
              {anime?.title}
            </motion.h1>

            {/* Meta */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '1rem', flexWrap: 'wrap' }}
            >
              {anime?.score && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Star size={16} fill="var(--accent-gold)" color="var(--accent-gold)" />
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent-gold)', fontSize: '0.95rem' }}>
                    {anime.score.toFixed(1)}
                  </span>
                </div>
              )}
              {anime?.type && <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600 }}>{anime.type}</span>}
              {anime?.episodes && <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{anime.episodes} Episodes</span>}
              {anime?.year && <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{anime.year}</span>}
            </motion.div>

            {/* Genres */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1.2rem' }}
            >
              {anime?.genres?.slice(0, 4).map(g => (
                <span key={g.mal_id} className={`tag ${getGenreClass(g.name)}`}>{g.name}</span>
              ))}
            </motion.div>

            {/* Synopsis */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{
                color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7,
                marginBottom: '2rem', maxWidth: '500px',
                display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden',
              }}
            >
              {anime?.synopsis?.replace(/\[Written by.*?\]/, '').trim() || 'No synopsis available.'}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}
            >
              <button
                className="btn-primary"
                onClick={() => navigate(`/anime/${anime?.mal_id}`)}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '14px 28px', fontSize: '1rem' }}
              >
                <Play size={18} fill="white" /> Watch Now
              </button>
              <button
                className="btn-ghost"
                onClick={handleList}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '14px 24px', fontSize: '1rem', borderColor: inList ? 'var(--accent-mint)' : undefined, color: inList ? 'var(--accent-mint)' : undefined }}
              >
                {inList ? <><Check size={18} /> In My List</> : <><Plus size={18} /> Add to List</>}
              </button>
              <button
                className="btn-ghost"
                onClick={() => navigate(`/anime/${anime?.mal_id}`)}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '14px 24px', fontSize: '1rem' }}
              >
                <Info size={18} /> More Info
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Thumbnail selector */}
      <div style={{
        position: 'absolute', bottom: '120px', right: '5%',
        display: 'flex', flexDirection: 'column', gap: '8px',
        alignItems: 'flex-end',
      }}>
        {hero.map((a, i) => (
          <motion.div
            key={a.mal_id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
            onClick={() => setCurrent(i)}
            style={{
              width: i === current ? '80px' : '64px',
              height: i === current ? '105px' : '84px',
              borderRadius: '8px', overflow: 'hidden', cursor: 'pointer',
              border: i === current ? '2px solid var(--accent-cyber)' : '1px solid rgba(255,255,255,0.1)',
              boxShadow: i === current ? 'var(--glow-cyber)' : 'none',
              transition: 'all 0.3s ease',
              opacity: i === current ? 1 : 0.5,
              flexShrink: 0,
            }}
          >
            <img src={a.images?.jpg?.image_url} alt={a.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </motion.div>
        ))}
      </div>

      {/* Progress dots */}
      <div style={{
        position: 'absolute', bottom: '80px', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', gap: '8px',
      }}>
        {hero.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            style={{
              width: i === current ? '24px' : '8px', height: '8px',
              borderRadius: '4px', border: 'none', cursor: 'pointer',
              background: i === current ? 'var(--accent-cyber)' : 'rgba(255,255,255,0.3)',
              transition: 'all 0.3s ease',
              boxShadow: i === current ? 'var(--glow-cyber)' : 'none',
            }}
          />
        ))}
      </div>

      {/* Arrow navigation */}
      <button
        onClick={() => setCurrent(c => (c - 1 + hero.length) % hero.length)}
        style={{
          position: 'absolute', left: '2rem', top: '50%', transform: 'translateY(-50%)',
          width: '44px', height: '44px', borderRadius: '50%',
          background: 'rgba(13,11,36,0.7)', border: '1px solid var(--border-subtle)',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--text-primary)', backdropFilter: 'blur(8px)', transition: 'all 0.2s',
        }}
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={() => setCurrent(c => (c + 1) % hero.length)}
        style={{
          position: 'absolute', right: '5%', top: '50%', transform: 'translateY(-50%)',
          width: '44px', height: '44px', borderRadius: '50%',
          background: 'rgba(13,11,36,0.7)', border: '1px solid var(--border-subtle)',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--text-primary)', backdropFilter: 'blur(8px)', transition: 'all 0.2s',
        }}
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
