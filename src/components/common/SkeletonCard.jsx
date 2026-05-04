export default function SkeletonCard() {
  return (
    <div style={{ borderRadius: '12px', overflow: 'hidden', background: 'var(--bg-surface)' }}>
      <div className="skeleton" style={{ paddingTop: '140%', width: '100%' }} />
      <div style={{ padding: '12px' }}>
        <div className="skeleton" style={{ height: '14px', borderRadius: '4px', marginBottom: '8px', width: '80%' }} />
        <div className="skeleton" style={{ height: '12px', borderRadius: '4px', width: '50%' }} />
      </div>
    </div>
  );
}

export function SkeletonHero() {
  return (
    <div style={{ width: '100%', height: '100vh', background: 'var(--bg-deep)' }} className="skeleton" />
  );
}
