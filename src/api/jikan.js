import axios from 'axios';

const BASE_URL = 'https://api.jikan.moe/v4';

const api = axios.create({ baseURL: BASE_URL, timeout: 15000 });

const delay = (ms) => new Promise(res => setTimeout(res, ms));

api.interceptors.response.use(
  res => res,
  async (err) => {
    if (err.response?.status === 429) {
      await delay(1000);
      return api.request(err.config);
    }
    return Promise.reject(err);
  }
);

export const animeAPI = {
  getTopAnime: (page = 1, filter = 'bypopularity') =>
    api.get(`/top/anime?page=${page}&filter=${filter}&limit=24`),
  getSeasonNow: () => api.get('/seasons/now?limit=24'),
  getSeasonUpcoming: () => api.get('/seasons/upcoming?limit=12'),
  getAnimeById: (id) => api.get(`/anime/${id}/full`),
  getAnimeCharacters: (id) => api.get(`/anime/${id}/characters`),
  getAnimeEpisodes: (id, page = 1) => api.get(`/anime/${id}/episodes?page=${page}`),
  getAnimeVideos: (id) => api.get(`/anime/${id}/videos`),
  getAnimeRecommendations: (id) => api.get(`/anime/${id}/recommendations`),
  searchAnime: (query, page = 1, genres = '', type = '') => {
    let url = `/anime?q=${encodeURIComponent(query)}&page=${page}&limit=20`;
    if (genres) url += `&genres=${genres}`;
    if (type) url += `&type=${type}`;
    return api.get(url);
  },
  getAnimeByGenre: (genreId, page = 1) =>
    api.get(`/anime?genres=${genreId}&page=${page}&limit=20&order_by=score&sort=desc`),
  getRandomAnime: () => api.get('/random/anime'),
  getGenres: () => api.get('/genres/anime'),
  getSchedule: (day = 'monday') => api.get(`/schedules?filter=${day}`),
  getAnimeStats: (id) => api.get(`/anime/${id}/statistics`),
};

export default api;
