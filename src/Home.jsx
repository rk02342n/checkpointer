import React, { useState, useEffect } from 'react';
import { Heart, Clock, Plus, Search, User, Gamepad2, Eye } from 'lucide-react';
import Modal from './components/common/Modal';
import StarRating from './components/common/StarRating';
import Poster from './components/common/Poster';
import formatRating from './utils/formatRating';
import Trending from './components/Trending';
import RecentReviews from './components/RecentReviews';
import Sidebar from './components/common/Sidebar';
import { MOCK_GAMES, MOCK_REVIEWS } from './assets/Mock';
const API_URL = "http://localhost:8000/api";
import { useNavigate } from 'react-router-dom';
import Navbar from './components/common/Navbar';

// --- MAIN APP ---

export default function Home() {
  const [view, setView] = useState('home'); // home, profile, game
  const [activeGame, setActiveGame] = useState(null);
  const [showLogModal, setShowLogModal] = useState(false);
  
  // State initialization with Mock data as fallback
  const [games, setGames] = useState(MOCK_GAMES);
  const [reviews, setReviews] = useState(MOCK_REVIEWS);
  const [watchlist, setWatchlist] = useState([3, 8]);
  const [favorites, setFavorites] = useState([1, 10, 16, 12]);
  
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  // Fetch Data from Node Server
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Try fetching games
        const gamesRes = await fetch(`${API_URL}/games`);
        if (gamesRes.ok) setGames(await gamesRes.json());

        // Try fetching reviews
        const reviewsRes = await fetch(`${API_URL}/reviews`);
        if (reviewsRes.ok) setReviews(await reviewsRes.json());

        // Try fetching user profile
        const userRes = await fetch(`${API_URL}/user`);
        if (userRes.ok) {
          const userData = await userRes.json();
          setWatchlist(userData.watchlist);
          setFavorites(userData.favorites);
        }
      } catch (err) {
        console.log("Server not running, using mock data.");
      }
    };
    fetchData();
  }, []);

  // Derived state
  const recentReviews = [...reviews].sort((a, b) => new Date(b.date) - new Date(a.date));
  const filteredGames = games.filter(g => g.title.toLowerCase().includes(searchQuery.toLowerCase()));

  // Handlers
  const handleGameClick = (game) => {
    setActiveGame(game);
    setView('game');
    window.scrollTo(0, 0);
    navigate(`game/${game.id}`);
  };

  const toggleWatchlist = async (id) => {
    // Optimistic
    setWatchlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    
    try {
      await fetch(`${API_URL}/user/watchlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gameId: id })
      });
    } catch (err) { console.error(err); }
  };

  const toggleFavorite = async (id) => {
    // Optimistic
    setFavorites(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

    try {
      await fetch(`${API_URL}/user/favorites`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gameId: id })
      });
    } catch (err) { console.error(err); }
  };

  // --- SUB-VIEWS ---

  const HomeView = () => (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 justify-center">
      {/* Hero Section */}
      <div className="relative rounded-2xl bg-amber-300 hover:bg-blue-300 border-2 transition-colors duration-500 border-black shadow-2xl">
        {/* <div className="absolute inset-0 bg-gradient-to-r from-red-800 via-transparent to-transparent z-10" /> */}
        {/* <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-30" /> */}
        
        <div className="relative z-20 p-8 md:p-12 flex flex-col md:flex-row gap-8 items-end md:items-center">
          <div className="flex-1 space-y-4 items-center justify-center">
            <h1 className="text-4xl md:text-6xl font-black text-black/30 tracking-tighter uppercase">
              Welcome to <span className="text-black">Checkpointer.</span>
            </h1>
            <p className="text-lg md:text-lg font-semibold text-black">
              Track and log games for yourself, and others.
            </p>
            <button 
              onClick={() => { setShowLogModal(true); if(!activeGame) setSearchQuery(''); }}
              className="text-black font-bold py-3 px-8 shadow-lg shadow-green-900/20 bg-white outline-2 outline-black hover:outline-4 hover:rounded-full active:text-xs"
            >
              Start Logging
            </button>
          </div>
        </div>
      </div>

      {/* Popular/Trending Section */}
      <Trending onGameClick={ handleGameClick }/>

      {/* Recent Reviews Feed */}
      <section className="grid md:grid-cols-3 gap-8">
        <RecentReviews />
        {/* <Sidebar /> */}
      </section>
    </div>
  );

  const ProfileView = () => {
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-10 max-w-full">
        {/* Profile Header */}
        <div className="flex flex-col w-full md:flex-row items-center gap-8 pb-8 border-b border-zinc-100">

            {/* profile picture */}
          <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-green-400 to-blue-600 p-1 shrink-0">
            <div className="w-full h-full rounded-full bg-zinc-950 flex items-center justify-center overflow-hidden">
               <User className="w-16 h-16 text-zinc-700" />
            </div>
          </div>
          
          <div className="text-center md:text-left space-y-4 flex-1">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-black">PlayerOne</h1>
                <p className="text-zinc-800 text-sm">Joined December 2023</p>
              </div>
              <button className="px-4 py-2 bg-transparent border border-zinc-800 text-black rounded hover:bg-zinc-800 hover:text-blue-600 transition-colors text-xs font-bold uppercase tracking-wider">
                Edit Profile
              </button>
            </div>
            
            <div className="flex items-center justify-center md:justify-start gap-8">
              <div className="text-center md:text-left">
                <span className="block text-xl font-bold text-black">{reviews.length}</span>
                <span className="text-xs text-zinc-500 uppercase tracking-wider">Games</span>
              </div>
              <div className="text-center md:text-left">
                <span className="block text-xl font-bold text-black">2023</span>
                <span className="text-xs text-zinc-500 uppercase tracking-wider">This Year</span>
              </div>
              <div className="text-center md:text-left">
                <span className="block text-xl font-bold text-black">{watchlist.length}</span>
                <span className="text-xs text-zinc-500 uppercase tracking-wider">Watchlist</span>
              </div>
            </div>
          </div>
        </div>

        {/* Favorites */}
        <section>
          <h2 className="text-black text-sm font-bold uppercase tracking-widest border-b border-zinc-800 pb-2 mb-4">Favorite Games</h2>
          {favorites.length > 0 ? (
            <div className="flex gap-4 overflow-x-auto pb-4">
              {favorites.map(id => {
                 const game = games.find(g => g.id === id);
                 if (!game) return null;
                 return <Poster key={id} game={game} size="md" onClick={handleGameClick} />;
              })}
            </div>
          ) : (
             <div className="h-32 bg-indigo-400/10 border border-dashed border-zinc-800 rounded-lg flex items-center justify-center text-zinc-600">
                Select your top 4 games
             </div>
          )}
        </section>

        {/* Recent Activity */}
        <section className="grid md:grid-cols-4 gap-8">
           <div className="md:col-span-3">
             <h2 className="text-zinc-300 text-sm font-bold uppercase tracking-widest border-b border-zinc-800 pb-2 mb-4">Recent Diary</h2>
             <div className="space-y-4">
                {reviews.map(review => {
                  const game = games.find(g => g.id === review.gameId);
                  if (!game) return null;
                  return (
                    <div key={review.id} className="flex gap-4 py-4 border-b border-zinc-800/50 last:border-0">
                       <div className="w-12 h-16 shrink-0 bg-zinc-800 rounded overflow-hidden cursor-pointer" onClick={() => handleGameClick(game)}>
                          <div className={`w-full h-full bg-gradient-to-br ${game.color}`} />
                       </div>
                       <div>
                          <div className="flex items-baseline gap-2">
                             <span className="text-black font-bold hover:underline cursor-pointer" onClick={() => handleGameClick(game)}>{game.title}</span>
                             <span className="text-zinc-500 text-xs">{game.year}</span>
                          </div>
                          <div className="flex items-center gap-2 my-1">
                             <StarRating rating={review.rating} />
                             {review.liked && <Heart className="w-3 h-3 text-red-500 fill-red-500" />}
                          </div>
                          <p className="text-black text-sm font-serif">{review.text}</p>
                       </div>
                    </div>
                  )
                })}
             </div>
           </div>

           <div>
              <h2 className="text-zinc-300 text-sm font-bold uppercase tracking-widest border-b border-zinc-800 pb-2 mb-4">Watchlist</h2>
              <div className="grid grid-cols-2 gap-2">
                {watchlist.map(id => {
                   const game = games.find(g => g.id === id);
                   if (!game) return null;
                   return <Poster key={id} game={game} size="sm" onClick={handleGameClick} />;
                })}
              </div>
           </div>
        </section>
      </div>
    );
  };

  return (
    <div className="min-w-full overflow-x-hidden text-black font-sans selection:bg-green-500/30 outline-black rounded-xl">
      
      {/* --- NAVBAR --- */}
    <Navbar logModalTrigger={showLogModal}/>

      {/* --- CONTENT --- */}
      <main className="container w-screen mx-auto px-4 py-8 min-h-[calc(100vh-64px)]  bg-orange-200 border-2 border-black rounded-xl">
        {view === 'home' && <HomeView />}
        {/* {view === 'game' && navigate(`/game/${activeGame.id}`)} */}
        {view === 'profile' && <ProfileView />}
      </main>

      {/* --- FOOTER --- */}
      <footer className="border-t border-zinc-800 bg-zinc-950 py-12 mt-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-6 h-6 text-zinc-600" />
            <span className="font-bold text-zinc-500">GameBoxd © 2024</span>
          </div>
          <div className="flex gap-6 text-sm text-zinc-500">
            <a href="#" className="hover:text-white transition-colors">About</a>
            <a href="#" className="hover:text-white transition-colors">News</a>
            <a href="#" className="hover:text-white transition-colors">Pro</a>
            <a href="#" className="hover:text-white transition-colors">Apps</a>
            <a href="#" className="hover:text-white transition-colors">API</a>
          </div>
        </div>
      </footer>
      
      {/* Global Styles for nicer scrollbar */}
      <style>{`
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { bg: #09090b; }
        ::-webkit-scrollbar-thumb { background: #27272a; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #3f3f46; }
      `}</style>
    </div>
  );
}