import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem', textAlign: 'center', padding: '2rem' }}>
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(5rem, 15vw, 10rem)', fontWeight: 900, lineHeight: 1, marginBottom: '1rem' }}>
          <span className="gradient-text-sakura">4</span>
          <span className="gradient-text-cyber">0</span>
          <span className="gradient-text-premium">4</span>
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, marginBottom: '10px' }}>
          Page Not Found
        </h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '360px', margin: '0 auto 2rem', lineHeight: 1.6 }}>
          The anime you're looking for has been isekai'd to another dimension. Try searching again.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button className="btn-primary" onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Home size={16} /> Go Home
          </button>
          <button className="btn-ghost" onClick={() => navigate('/search')} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Search size={16} /> Search
          </button>
        </div>
      </motion.div>
    </div>
  );
}
