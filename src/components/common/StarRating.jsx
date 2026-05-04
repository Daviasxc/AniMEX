import { Star } from 'lucide-react';

export default function StarRating({ score }) {
  const stars = score ? Math.round(score / 2) : 0;
  return (
    <div style={{ display: 'flex', gap: '2px', alignItems: 'center' }}>
      {[1,2,3,4,5].map(i => (
        <Star
          key={i}
          size={12}
          fill={i <= stars ? 'var(--accent-gold)' : 'none'}
          color={i <= stars ? 'var(--accent-gold)' : 'var(--text-muted)'}
        />
      ))}
    </div>
  );
}
