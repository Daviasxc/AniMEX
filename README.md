# 🎌 AniMEX — Premium Anime Streaming Platform

A full-featured, production-ready anime streaming frontend built with React, Vite, Tailwind CSS, Framer Motion, and the Jikan (MyAnimeList) public API.

---

## ✨ Features

### Core
- **Hero Carousel** — Auto-rotating featured anime with cinematic backdrop + thumbnail selectors
- **Dynamic Sections** — Currently Airing · This Season · Most Popular · Fan Favorites · Coming Soon
- **Anime Detail Page** — Full info: synopsis, stats, genres, characters, trailer, streaming links, recommendations
- **YouTube Trailer Player** — Embedded official trailers via YouTube iframe
- **Search** — Real-time search with debounce, genre & type filters, pagination
- **My List** — Add/remove favorites, grid/list view toggle, filter within list
- **Continue Watching** — Persisted progress simulation per anime
- **Trending** — Filter by Popularity · Airing · Favorites · Top Rated with pagination
- **Seasonal** — Current & upcoming season browsers with season detection
- **User Auth** — Sign up / log in (local, persisted via Zustand + localStorage)
- **Profile Page** — Editable username, stats dashboard, watch history
- **Notifications** — Animated toast notifications for all user actions
- **404 Page** — Themed "isekai'd" not found page

### UX/Design
- **Dark anime aesthetic** — Deep space color palette with sakura/cyber/gold accents
- **Orbitron display font** + Nunito body + Space Mono for scores
- **Framer Motion** — Page transitions, card reveals, modal animations, stagger effects
- **Grain texture overlay** — Film-like noise for depth
- **Animated borders** — Gradient-flow border for auth modal
- **Skeleton loaders** — Shimmer placeholders during API fetch
- **Hover micro-interactions** — Card lift + scale + image zoom + action overlay
- **Airing live badge** — Pulsing green indicator for currently airing anime
- **Custom scrollbar** — Purple accent scrollbar
- **Fully responsive** — Mobile hamburger menu, adaptive grid layouts

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# 1. Unzip the project
unzip animex.zip
cd animex

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

---

## 🗂 Project Structure

```
animex/
├── src/
│   ├── api/
│   │   └── jikan.js          # Jikan API v4 client (axios)
│   ├── components/
│   │   ├── anime/
│   │   │   ├── AnimeCard.jsx         # Card with hover overlay, score, list toggle
│   │   │   ├── AnimeRow.jsx          # Horizontal scroll row with nav arrows
│   │   │   ├── HeroSection.jsx       # Cinematic carousel hero
│   │   │   └── ContinueWatching.jsx  # Progress cards
│   │   ├── auth/
│   │   │   └── AuthModal.jsx         # Login / Register modal
│   │   ├── common/
│   │   │   ├── Notification.jsx      # Toast notifications
│   │   │   ├── SkeletonCard.jsx      # Loading placeholders
│   │   │   └── StarRating.jsx        # Star rating display
│   │   ├── layout/
│   │   │   ├── Navbar.jsx            # Sticky nav with mobile menu
│   │   │   └── SearchOverlay.jsx     # Full-screen search overlay
│   │   └── player/
│   │       └── VideoPlayer.jsx       # YouTube trailer embed modal
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── AnimeDetailPage.jsx
│   │   ├── SearchPage.jsx
│   │   ├── TrendingPage.jsx
│   │   ├── SeasonalPage.jsx
│   │   ├── MyListPage.jsx
│   │   ├── ProfilePage.jsx
│   │   └── NotFoundPage.jsx
│   ├── store/
│   │   └── useStore.js       # Zustand stores (auth, lists, UI)
│   ├── utils/
│   │   └── helpers.js        # Genre color map, score classes, formatters
│   ├── index.css             # Design system: CSS vars, animations, utility classes
│   ├── App.jsx               # Router + QueryClient + global layout
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## 🔌 API

Uses [Jikan API v4](https://jikan.moe/) (free, no key required):

| Endpoint | Usage |
|---|---|
| `GET /top/anime` | Popular, airing, favorite, top-rated |
| `GET /seasons/now` | Current season |
| `GET /seasons/upcoming` | Upcoming season |
| `GET /anime/:id/full` | Full anime details |
| `GET /anime/:id/characters` | Cast list |
| `GET /anime/:id/videos` | Trailers |
| `GET /anime/:id/recommendations` | Similar anime |
| `GET /anime?q=...` | Search with filters |

Rate limit: 3 requests/sec — automatic retry on 429 is built in.

---

## 🛠 Tech Stack

| Layer | Tech |
|---|---|
| Framework | React 18 + Vite |
| Routing | React Router DOM v6 |
| State | Zustand (with persist middleware) |
| Data fetching | TanStack Query v5 |
| HTTP | Axios |
| Animations | Framer Motion |
| Styling | Tailwind CSS v4 + custom CSS variables |
| Icons | Lucide React |
| Fonts | Google Fonts (Orbitron, Nunito, Space Mono) |

---

## 🎨 Design System

### Colors
```css
--accent-sakura:  #FF3B6E   /* Primary CTA, hot pink */
--accent-cyber:   #00D4FF   /* Secondary, cyan */
--accent-purple:  #9B5DE5   /* Tertiary, purple */
--accent-gold:    #FFD700   /* Scores */
--accent-mint:    #00F5A0   /* Airing status */
--bg-void:        #03020A   /* Page background */
--bg-card:        #1A1640   /* Cards */
```

### Typography
- **Display**: Orbitron — logos, headings, UI labels
- **Body**: Nunito — all body text, buttons, descriptions
- **Mono**: Space Mono — scores, episode numbers, ranks

---

## 📝 Notes

- **No copyright content** is hosted. Only official YouTube trailers are embedded.
- Auth is **local-only** (no backend). Data persists in browser localStorage.
- The Jikan API is free and public — no API key needed.
- "Continue Watching" simulates progress with random values for demo purposes.

---

## 🔮 Possible Extensions

- Add a real backend (Supabase / Firebase) for cross-device sync
- Implement actual episode tracking with a database
- Add user reviews and ratings
- Integrate AniList or Kitsu API for richer data
- Add PWA support for offline functionality
