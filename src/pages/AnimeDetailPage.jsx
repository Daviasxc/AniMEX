import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Plus, Check, Star, Tv, Users, ChevronLeft, ExternalLink, Heart, BarChart2 } from 'lucide-react';
import { animeAPI } from '../api/jikan';
import { useListStore, useAuthStore, useUIStore } from '../store/useStore';
import { getGenreClass, formatScore } from '../utils/helpers';
import VideoPlayer from '../components/player/VideoPlayer';
import AnimeCard from '../components/anime/AnimeCard';

export default function AnimeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showPlayer, setShowPlayer] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const { addToList, removeFromList, isInList } = useListStore();
  const { isAuthenticated } = useAuthStore();
  const { setAuthModalOpen, showNotification } = useUIStore();

  const { data: animeData, isLoading } = useQuery({
    queryKey: ['anime', id],
    queryFn: () => animeAPI.getAnimeById(id),
    staleTime: 10 * 60 * 1000,
  });

  const { data: charsData } = useQuery({
    queryKey: ['anime-chars', id],
    queryFn: () => animeAPI.getAnimeCharacters(id),
    staleTime: 10 * 60 * 1000,
  });

  const { data: videosData } = useQuery({
    queryKey: ['anime-videos', id],
    queryFn: () => animeAPI.getAnimeVideos(id),
    staleTime: 10 * 60 * 1000,
  });

  const { data: recsData } = useQuery({
    queryKey: ['anime-recs', id],
    queryFn: () => animeAPI.getAnimeRecommendations(id),
    staleTime: 10 * 60 * 1000,
  });

  const anime = animeData?.data?.data;
  const characters = charsData?.data?.data?.slice(0, 12) || [];
  const videos = videosData?.data?.data;
  const recs = recsData?.data?.data?.slice(0, 12) || [];
  const inList = isInList(anime?.mal_id);

  const trailerYtId = anime?.trailer?.youtube_id || videos?.promo?.[0]?.trailer?.youtube_id;

  const handleList = () => {
    if (!isAuthenticated) { setAuthModalOpen(true); return; }
    if (inList) { removeFromList(anime.mal_id); showNotification('Removed from My List', 'error'); }
    else { addToList(anime); showNotification('Added to My List!'); }
  };

  if (isLoading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '3px solid var(--accent-cyber)', borderTopColor: 'transparent', animation: 'spin-slow 0.8s linear infinite', margin: '0 auto 16px' }} />
          <p style={{ color: 'var(--text-muted)' }}>Loading anime...</p>
        </div>
      </div>
    );
  }

  if (!anime) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>Anime not found.</div>;

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'characters', label: `Characters (${characters.length})` },
    { id: 'episodes', label: 'Episodes' },
    { id: 'related', label: 'Related' },
  ];

  const statsItems = [
    { label: 'Score', value: formatScore(anime.score), icon: Star, color: 'var(--accent-gold)' },
    { label: 'Ranked', value: anime.rank ? `#${anime.rank}` : 'N/A', icon: BarChart2, color: 'var(--accent-cyber)' },
    { label: 'Popularity', value: anime.popularity ? `#${anime.popularity}` : 'N/A', icon: Heart, color: 'var(--accent-sakura)' },
    { label: 'Members', value: anime.members ? `${(anime.members / 1000).toFixed(0)}K` : 'N/A', icon: Users, color: 'var(--accent-mint)' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-void)' }}>
      {/* Hero Banner */}
      <div style={{ position: 'relative', height: '70vh', minHeight: '500px', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${anime.images?.jpg?.large_image_url})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          filter: 'brightness(0.25)',
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--bg-void) 0%, transparent 60%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, var(--bg-void) 0%, transparent 60%)' }} />

        <button
          onClick={() => navigate(-1)}
          style={{
            position: 'absolute', top: '90px', left: '2rem',
            display: 'flex', alignItems: 'center', gap: '8px',
            background: 'rgba(13,11,36,0.6)', backdropFilter: 'blur(12px)',
            border: '1px solid var(--border-subtle)', borderRadius: '8px',
            padding: '8px 14px', color: 'var(--text-secondary)', cursor: 'pointer',
            fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem',
            transition: 'all 0.2s',
          }}
        >
          <ChevronLeft size={16} /> Back
        </button>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '2.5rem', marginTop: '-200px', position: 'relative', zIndex: 10 }}>
          {/* Poster */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.6)', border: '1px solid var(--border-subtle)', position: 'sticky', top: '90px' }}>
              <img
                src={anime.images?.jpg?.large_image_url}
                alt={anime.title}
                style={{ width: '100%', display: 'block' }}
              />
            </div>

            {/* Quick stats */}
            <div style={{ marginTop: '16px', background: 'var(--bg-card)', borderRadius: '12px', padding: '16px', border: '1px solid var(--border-subtle)' }}>
              {[
                { label: 'Type', value: anime.type },
                { label: 'Episodes', value: anime.episodes || '?' },
                { label: 'Status', value: anime.status },
                { label: 'Season', value: anime.season ? `${anime.season} ${anime.year}` : anime.year || 'N/A' },
                { label: 'Studio', value: anime.studios?.[0]?.name || 'N/A' },
                { label: 'Rating', value: anime.rating?.split(' - ')[0] || 'N/A' },
                { label: 'Source', value: anime.source || 'N/A' },
                { label: 'Duration', value: anime.duration || 'N/A' },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600, textAlign: 'right', maxWidth: '140px' }}>{value || 'N/A'}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Detail */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            {/* Title & Meta */}
            <div style={{ marginBottom: '1.5rem' }}>
              {anime.airing && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                  <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--accent-mint)' }} className="pulse-glow" />
                  <span style={{ color: 'var(--accent-mint)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>Currently Airing</span>
                </div>
              )}
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 900, marginBottom: '6px', lineHeight: 1.1 }}>
                {anime.title}
              </h1>
              {anime.title_english && anime.title_english !== anime.title && (
                <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '8px' }}>{anime.title_english}</p>
              )}
              {anime.title_japanese && (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontFamily: 'serif' }}>{anime.title_japanese}</p>
              )}
            </div>

            {/* Stats row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '1.5rem' }}>
              {statsItems.map(({ label, value, icon: Icon, color }) => (
                <div key={label} style={{ background: 'var(--bg-card)', borderRadius: '12px', padding: '14px', textAlign: 'center', border: '1px solid var(--border-subtle)' }}>
                  <Icon size={18} style={{ color, margin: '0 auto 6px' }} />
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 700, color }}>{value}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase', marginTop: '2px' }}>{label}</div>
                </div>
              ))}
            </div>

            {/* Genre tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1.5rem' }}>
              {anime.genres?.map(g => <span key={g.mal_id} className={`tag ${getGenreClass(g.name)}`}>{g.name}</span>)}
              {anime.themes?.map(t => <span key={t.mal_id} className="tag tag-default">{t.name}</span>)}
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '2rem' }}>
              <button
                className="btn-primary"
                onClick={() => setShowPlayer(true)}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '14px 28px', fontSize: '1rem' }}
              >
                <Play size={18} fill="white" /> Watch Trailer
              </button>
              <button
                className="btn-ghost"
                onClick={handleList}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px', padding: '14px 24px',
                  borderColor: inList ? 'var(--accent-mint)' : undefined,
                  color: inList ? 'var(--accent-mint)' : undefined,
                }}
              >
                {inList ? <><Check size={18} /> In My List</> : <><Plus size={18} /> Add to List</>}
              </button>
              {anime.url && (
                <a href={anime.url} target="_blank" rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '14px 20px', background: 'none', borderRadius: '8px', border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: 600, textDecoration: 'none', transition: 'all 0.2s' }}>
                  <ExternalLink size={16} /> MAL
                </a>
              )}
            </div>

            {/* Tabs */}
            <div style={{ borderBottom: '1px solid var(--border-subtle)', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '0' }}>
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      padding: '12px 20px', fontSize: '0.875rem', fontWeight: 700,
                      fontFamily: 'var(--font-body)', letterSpacing: '0.3px',
                      color: activeTab === tab.id ? 'var(--accent-cyber)' : 'var(--text-muted)',
                      borderBottom: activeTab === tab.id ? '2px solid var(--accent-cyber)' : '2px solid transparent',
                      transition: 'all 0.2s', marginBottom: '-1px',
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === 'overview' && (
                  <div>
                    <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>Synopsis</h3>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.95rem', whiteSpace: 'pre-line' }}>
                      {anime.synopsis?.replace(/\[Written by.*?\]/g, '').trim() || 'No synopsis available.'}
                    </p>
                    {anime.background && (
                      <>
                        <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', margin: '1.5rem 0 12px' }}>Background</h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.9rem' }}>{anime.background}</p>
                      </>
                    )}
                    {anime.streaming?.length > 0 && (
                      <>
                        <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', margin: '1.5rem 0 12px' }}>Streaming On</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                          {anime.streaming.map(s => (
                            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"
                              style={{ padding: '6px 14px', background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', borderRadius: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none', transition: 'all 0.2s' }}>
                              {s.name}
                            </a>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {activeTab === 'characters' && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '12px' }}>
                    {characters.length === 0 ? (
                      <p style={{ color: 'var(--text-muted)', gridColumn: '1/-1' }}>No character data available.</p>
                    ) : characters.map(c => (
                      <div key={c.character.mal_id} style={{ background: 'var(--bg-card)', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border-subtle)', textAlign: 'center', padding: '12px 8px' }}>
                        <img src={c.character.images?.jpg?.image_url} alt={c.character.name}
                          style={{ width: '72px', height: '72px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--border-subtle)', marginBottom: '8px' }} />
                        <p style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {c.character.name}
                        </p>
                        <p style={{ fontSize: '0.7rem', color: c.role === 'Main' ? 'var(--accent-cyber)' : 'var(--text-muted)', fontWeight: 600 }}>{c.role}</p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'episodes' && (
                  <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                    <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                      <Tv size={28} color="var(--accent-cyber)" />
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: '8px' }}>Episode List</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>
                      {anime.episodes ? `${anime.episodes} episodes available` : 'Episode count unknown'}
                    </p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', maxWidth: '400px', margin: '0 auto', lineHeight: 1.6 }}>
                      AniMEX provides trailers and information. To watch full episodes, please visit official streaming platforms like Crunchyroll, Funimation, or Netflix.
                    </p>
                    {anime.streaming?.map(s => (
                      <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"
                        className="btn-ghost"
                        style={{ display: 'inline-block', marginTop: '16px', marginRight: '8px' }}>
                        Watch on {s.name}
                      </a>
                    ))}
                  </div>
                )}

                {activeTab === 'related' && (
                  <div>
                    {recs.length > 0 ? (
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '16px' }}>
                        {recs.map(r => <AnimeCard key={r.entry.mal_id} anime={{ ...r.entry, mal_id: r.entry.mal_id, title: r.entry.title, images: r.entry.images }} />)}
                      </div>
                    ) : <p style={{ color: 'var(--text-muted)' }}>No recommendations found.</p>}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Video Player Modal */}
      <AnimatePresence>
        {showPlayer && (
          <VideoPlayer anime={anime} videoId={trailerYtId} onClose={() => setShowPlayer(false)} />
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .detail-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}
