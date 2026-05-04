import { motion } from 'framer-motion';
import { X, Play, ExternalLink } from 'lucide-react';
import { useListStore } from '../../store/useStore';

export default function VideoPlayer({ anime, videoId, onClose }) {
  const { addContinueWatching } = useListStore();

  const handleStart = () => {
    const episode = 1;
    const progress = Math.floor(Math.random() * 60) + 10;
    addContinueWatching(anime, episode, progress);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.92 }}
        onClick={e => e.stopPropagation()}
        style={{
          width: '90%', maxWidth: '900px',
          background: 'var(--bg-deep)',
          borderRadius: '16px', overflow: 'hidden',
          border: '1px solid var(--border-subtle)',
          boxShadow: '0 40px 80px rgba(0,0,0,0.8)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700 }}>{anime?.title}</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>Official Trailer</p>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ position: 'relative', paddingTop: '56.25%', background: '#000' }}>
          {videoId ? (
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
              allow="autoplay; fullscreen"
              onLoad={handleStart}
              title="Anime Trailer"
            />
          ) : (
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: `url(${anime?.images?.jpg?.large_image_url})`,
              backgroundSize: 'cover', backgroundPosition: 'center',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexDirection: 'column', gap: '16px',
            }}>
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.7)' }} />
              <div style={{ position: 'relative', textAlign: 'center' }}>
                <div style={{
                  width: '72px', height: '72px', borderRadius: '50%',
                  background: 'rgba(255,59,110,0.9)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px',
                  boxShadow: 'var(--glow-sakura)',
                }}>
                  <Play size={32} fill="white" color="white" />
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  No trailer available for this title
                </p>
                <a
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(anime?.title + ' trailer')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    marginTop: '12px', color: 'var(--accent-cyber)', fontSize: '0.85rem', fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  <ExternalLink size={14} /> Search on YouTube
                </a>
              </div>
            </div>
          )}
        </div>

        <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border-subtle)' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
            🎬 Watching official trailer · Content licensed to respective rights holders
          </p>
        </div>
      </motion.div>
    </div>
  );
}
