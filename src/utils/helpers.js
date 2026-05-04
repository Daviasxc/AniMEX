export const genreColorMap = {
  'Action': 'tag-action',
  'Adventure': 'tag-action',
  'Fantasy': 'tag-fantasy',
  'Magic': 'tag-fantasy',
  'Sci-Fi': 'tag-scifi',
  'Mecha': 'tag-scifi',
  'Romance': 'tag-romance',
  'Comedy': 'tag-romance',
};

export const getGenreClass = (genre) => genreColorMap[genre] || 'tag-default';

export const getScoreClass = (score) => {
  if (!score) return '';
  if (score >= 8) return 'score-high';
  if (score >= 6) return 'score-mid';
  return 'score-low';
};

export const formatScore = (score) => score ? score.toFixed(1) : 'N/A';

export const getStatusColor = (status) => {
  switch (status) {
    case 'Currently Airing': return 'var(--accent-mint)';
    case 'Finished Airing': return 'var(--text-secondary)';
    case 'Not yet aired': return 'var(--accent-gold)';
    default: return 'var(--text-muted)';
  }
};

export const truncate = (str, n) => str && str.length > n ? str.slice(0, n - 1) + '...' : str;

export const formatEpisodes = (eps) => {
  if (!eps) return '? eps';
  return `${eps} ep${eps > 1 ? 's' : ''}`;
};

export const getYoutubeId = (url) => {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|youtube\.com.*(?:v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
};

export const GENRE_LIST = [
  { id: 1, name: 'Action' },
  { id: 4, name: 'Comedy' },
  { id: 8, name: 'Drama' },
  { id: 10, name: 'Fantasy' },
  { id: 14, name: 'Horror' },
  { id: 22, name: 'Romance' },
  { id: 24, name: 'Sci-Fi' },
  { id: 27, name: 'Shounen' },
  { id: 36, name: 'Slice of Life' },
  { id: 37, name: 'Supernatural' },
];
