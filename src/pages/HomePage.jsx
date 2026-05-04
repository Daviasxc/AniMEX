import { useQuery } from '@tanstack/react-query';
import { animeAPI } from '../api/jikan';
import HeroSection from '../components/anime/HeroSection';
import AnimeRow from '../components/anime/AnimeRow';
import ContinueWatching from '../components/anime/ContinueWatching';
import { useAuthStore } from '../store/useStore';

export default function HomePage() {
  const { isAuthenticated } = useAuthStore();

  const { data: popularData, isLoading: loadingPopular } = useQuery({
    queryKey: ['top-anime-popular'],
    queryFn: () => animeAPI.getTopAnime(1, 'bypopularity'),
    staleTime: 5 * 60 * 1000,
  });

  const { data: airingData, isLoading: loadingAiring } = useQuery({
    queryKey: ['top-anime-airing'],
    queryFn: () => animeAPI.getTopAnime(1, 'airing'),
    staleTime: 5 * 60 * 1000,
  });

  const { data: seasonData, isLoading: loadingSeason } = useQuery({
    queryKey: ['season-now'],
    queryFn: () => animeAPI.getSeasonNow(),
    staleTime: 10 * 60 * 1000,
  });

  const { data: upcomingData, isLoading: loadingUpcoming } = useQuery({
    queryKey: ['season-upcoming'],
    queryFn: () => animeAPI.getSeasonUpcoming(),
    staleTime: 10 * 60 * 1000,
  });

  const { data: favData, isLoading: loadingFav } = useQuery({
    queryKey: ['top-anime-favorite'],
    queryFn: () => animeAPI.getTopAnime(1, 'favorite'),
    staleTime: 5 * 60 * 1000,
  });

  const heroAnimes = popularData?.data?.data?.slice(0, 8) || [];

  return (
    <div style={{ background: 'var(--bg-void)', minHeight: '100vh' }}>
      <HeroSection animes={heroAnimes} />

      <div style={{ position: 'relative', zIndex: 1, marginTop: '-2px' }}>
        {isAuthenticated && <ContinueWatching />}

        <AnimeRow
          title="Currently Airing"
          animes={airingData?.data?.data}
          loading={loadingAiring}
          seeMoreLink="/trending?filter=airing"
          accent="var(--accent-mint)"
        />

        <AnimeRow
          title="This Season"
          animes={seasonData?.data?.data}
          loading={loadingSeason}
          seeMoreLink="/seasonal"
          accent="var(--accent-sakura)"
        />

        <AnimeRow
          title="Most Popular"
          animes={popularData?.data?.data}
          loading={loadingPopular}
          seeMoreLink="/trending"
          accent="var(--accent-cyber)"
        />

        <AnimeRow
          title="Fan Favorites"
          animes={favData?.data?.data}
          loading={loadingFav}
          seeMoreLink="/trending?filter=favorite"
          accent="var(--accent-gold)"
        />

        <AnimeRow
          title="Coming Soon"
          animes={upcomingData?.data?.data}
          loading={loadingUpcoming}
          seeMoreLink="/seasonal?upcoming=true"
          accent="var(--accent-purple)"
        />
      </div>

      {/* Footer */}
      <footer style={{
        padding: '3rem 2rem 2rem',
        borderTop: '1px solid var(--border-subtle)',
        marginTop: '2rem',
        textAlign: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '1rem' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 900 }}>
            <span className="gradient-text-sakura">ANI</span>
            <span style={{ color: 'var(--accent-cyber)' }}>MEX</span>
          </span>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: 1.8 }}>
          Data provided by <a href="https://jikan.moe" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-cyber)', textDecoration: 'none' }}>Jikan API</a> / MyAnimeList.<br />
          AniMEX does not host or distribute copyrighted content. All trailers are official YouTube embeds.
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '1rem' }}>
          © 2026 AniMEX · Developed by Daviasxc · Front-end Developer
        </p>
      </footer>
    </div>
  );
}
