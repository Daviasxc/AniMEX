import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import Navbar from './components/layout/Navbar';
import SearchOverlay from './components/layout/SearchOverlay';
import AuthModal from './components/auth/AuthModal';
import Notification from './components/common/Notification';

import HomePage from './pages/HomePage';
import AnimeDetailPage from './pages/AnimeDetailPage';
import SearchPage from './pages/SearchPage';
import TrendingPage from './pages/TrendingPage';
import SeasonalPage from './pages/SeasonalPage';
import MyListPage from './pages/MyListPage';
import ProfilePage from './pages/ProfilePage';
import NotFoundPage from './pages/NotFoundPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div style={{ minHeight: '100vh', background: 'var(--bg-void)' }}>
          <Navbar />
          <SearchOverlay />
          <AuthModal />
          <Notification />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/anime/:id" element={<AnimeDetailPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/trending" element={<TrendingPage />} />
            <Route path="/seasonal" element={<SeasonalPage />} />
            <Route path="/my-list" element={<MyListPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
