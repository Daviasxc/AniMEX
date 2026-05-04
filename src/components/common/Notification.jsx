import { useUIStore } from '../../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle } from 'lucide-react';

export default function Notification() {
  const { notification } = useUIStore();

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          key={notification.id}
          initial={{ opacity: 0, x: 100, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          style={{
            position: 'fixed', bottom: '2rem', right: '2rem',
            zIndex: 9998, maxWidth: '320px',
            background: 'var(--bg-card)',
            border: `1px solid ${notification.type === 'success' ? 'rgba(0,245,160,0.3)' : 'rgba(255,59,110,0.3)'}`,
            borderRadius: '12px', padding: '14px 18px',
            display: 'flex', alignItems: 'center', gap: '12px',
            backdropFilter: 'blur(20px)',
            boxShadow: notification.type === 'success' ? '0 0 20px rgba(0,245,160,0.15)' : '0 0 20px rgba(255,59,110,0.15)',
          }}
        >
          {notification.type === 'success'
            ? <CheckCircle size={20} color="var(--accent-mint)" />
            : <AlertCircle size={20} color="var(--accent-sakura)" />
          }
          <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 600 }}>
            {notification.message}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
