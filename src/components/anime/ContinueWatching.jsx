import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useListStore } from '../../store/useStore';

export default function ContinueWatching() {
  const { continueWatching } = useListStore();
  const navigate = useNavigate();

  if (!continueWatching.length) return null;

  return (
    <div style={{ marginBottom: '3rem', padding: '0 2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.2rem' }}>
        <div style={{ width: '3px', height: '24px', background: 'var(--accent-sakura)', borderRadius: '2px', boxShadow: 'var(--glow-sakura)' }} />
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, letterSpacing: '1px' }}>
          Continue Watching
        </h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
        {continueWatching.map((item, i) => (
          <motion.div
            key={item.mal_id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            style={{
              background: 'var(--bg-card)', borderRadius: '12px',
              overflow: 'hidden', border: '1px solid var(--border-subtle)',
              cursor: 'pointer', transition: 'all 0.3s ease',
              display: 'flex', alignItems: 'center', gap: '0',
            }}
            whileHover={{ scale: 1.02, borderColor: 'rgba(255,59,110,0.3)' }}
            onClick={() => navigate(`/anime/${item.mal_id}`)}
          >
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <img src={item.images?.jpg?.image_url} alt={item.title} style={{ width: '80px', height: '100px', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Play size={24} fill="white" color="white" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }} />
              </div>
            </div>
            <div style={{ flex: 1, padding: '12px', minWidth: 0 }}>
              <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {item.title}
              </h4>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                Episode {item.currentEpisode || 1}
              </p>
              <div style={{ height: '3px', background: 'var(--bg-elevated)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${item.progress || 30}%`, background: 'linear-gradient(90deg, var(--accent-sakura), var(--accent-purple))', borderRadius: '2px' }} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
