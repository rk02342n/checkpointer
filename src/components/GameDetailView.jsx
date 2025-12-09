import { MOCK_REVIEWS, MOCK_GAMES } from "../assets/Mock";
import { useState } from "react";
import { useParams } from "react-router-dom";
import Poster from "./common/Poster";
import { Eye, Clock, Heart } from "lucide-react";
import StarRating from "./common/StarRating";
import { useEffect } from "react";
import Navbar from "./common/Navbar";
import RecentReviews from "./RecentReviews";

const GameDetailView = () => {
    const [ games, setGames ] = useState(MOCK_GAMES);
    const [ reviews, setReviews ] = useState(MOCK_REVIEWS);
    const path = useParams();
    const [watchlist, setWatchlist] = useState([217, 8]);
    const [favorites, setFavorites] = useState([1, 10, 16, 12, 217]);
    const [error, setError] = useState();
    const [loading, setLoading] = useState(false);

    const [activeGame, setActiveGame] = useState({});
    
    const gameReviews = reviews.filter(r => r.gameId === activeGame.id);
    const avgRating = gameReviews.reduce((acc, r) => acc + r.rating, 0) / (gameReviews.length || 1);
    const isWatchlisted = watchlist.includes(activeGame.id);
    const isFavorited = favorites.includes(activeGame.id);
    const isPlayed = reviews.some(r => r.gameId === activeGame.id);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
              const response = await fetch(`http://localhost:8000/api/games/${path.id}`);
              if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
              }
              const result = await response.json();
              setActiveGame(result);
            } catch (error) {
              setError(error);
            } finally {
              setLoading(false);
            }
          };
          fetchData();
    }, []);

    if (!activeGame) return <div>Loading...</div>;

    return(
        
        <div className="w-full h-full duration-300 bg-amber-400/60 p-6 rounded-xl border-2 border-black">
        <Navbar />
        <div className="container mx-auto mt-10 px-4 relative z-10  ">
            <div className="flex flex-col md:flex-row gap-8">
            {/* Left Column: Poster & Actions */}
            <div className="flex flex-col items-center md:items-start space-y-4 shrink-0 ">
                <Poster game={activeGame} size="xl" className="shadow-lg rounded-lg outline-2 outline-black" />
                
                <div className="grid grid-cols-3 gap-2 w-full max-w-[250px] mt-4">
                <button
                    onClick={() => setShowLogModal(true)}
                    className="flex flex-col items-center justify-center gap-1 rounded bg-white text-black hover:bg-green-600 hover:text-amber-400 active:bg-green-800 transition-colors"
                >
                    <Eye className="w-5 h-5" />
                    <span className="text-[10px] uppercase font-bold tracking-wider">Log</span>
                </button>

                <button 
                    onClick={() => toggleWatchlist(activeGame.id)}
                    className={`flex flex-col items-center justify-center gap-1 p-2 rounded bg-white transition-colors hover:text-amber-400 hover:bg-indigo-500 active:text-amber-500 active:bg-indigo-800 ${isWatchlisted ? 'text-blue-400' : 'text-black'}`}
                >
                    <Clock className="w-5 h-5" />
                    <span className="text-[10px] uppercase font-bold tracking-wider">Watch</span>
                </button>

                <button 
                    onClick={() => toggleFavorite(activeGame.id)}
                    className={`flex flex-col items-center justify-center gap-1 p-2 rounded bg-white transition-colors hover:text-amber-400 hover:bg-red-500 active:text-red-500 active:bg-red-800 ${isFavorited ? 'text-red-500' : 'text-black'}`}
                >
                    <Heart className="w-5 h-5" />
                    <span className="text-[10px] uppercase font-bold tracking-wider">Like</span>
                </button>
                </div>

                <div className="w-full pt-4 border-t border-zinc-800 text-center md:text-left">
                <div className="text-xs uppercase tracking-widest mb-1 text-black">Total Logs</div>
                <div className="text-2xl mb-4 font-serif text-black">{gameReviews.length + 1240}</div>
                </div>
            </div>

            {/* Right Column: Info & Reviews */}
            <div className="flex-1 pt-0 text-center md:text-left">
                <div className="mb-8">
                    <h1 className="text-4xl font-black text-black mb-2 font-serif tracking-tight">{activeGame.title}</h1>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-black text-sm">
                    <span>{activeGame.year}</span>
                    <span>•</span>
                    <span>{activeGame.dev}</span>
                    <span>•</span>
                    <span className="px-2 py-0.5 border border-zinc-700 rounded text-black text-xs uppercase">{activeGame.genre}</span>
                </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                    <div className="prose prose-invert">
                    <h3 className="text-sm font-bold uppercase tracking-widest border-b text-black border-zinc-800 pb-2 mb-4">Synopsis</h3>
                    <p className="text-black leading-relaxed">
                        {activeGame.title} - In a world where shadows lengthen and heroes rise, players must embark on an unforgettable journey through {activeGame.genre === 'RPG' ? 'vast lands' : 'intricate levels'}, mastering unique mechanics and uncovering deep secrets. Developed by the visionary team at {activeGame.dev}.
                    </p>
                    </div>

                    <div>
                    <h3 className="text-black text-sm font-bold uppercase tracking-widest border-b border-zinc-800 pb-2 mb-4">
                        Friend Reviews
                    </h3>
                    {gameReviews.length > 0 ? (
                        <div className="space-y-4">
                        {gameReviews.map(r => (
                            <div key={r.id} className="bg-zinc-900/50 p-4 rounded border border-zinc-800/50">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-green-400 to-blue-500" />
                                <span className="text-sm font-bold text-zinc-300">You</span>
                                <StarRating rating={r.rating} />
                            </div>
                            <p className="text-black text-sm font-serif">"{r.text}"</p>
                            </div>
                        ))}
                        </div>
                    ) : (
                        <p className="text-black text-sm italic">No reviews from your circle yet.</p>
                    )}
                    </div>
                </div>

                </div>
            </div>
            </div>
        </div>

             {/* Backdrop */}
            <div className="flex flex-row h-84 gap-4 relative overflow-hidden mask-image-b items-end justify-end">
            
            <div className={`absolute inset-0 bg-indigo-200 opacity-100 w-2/3 rounded-xl border-2`} />
            
            <div className="bg-orange-200 rounded-xl p-6 h-full w-13/40 border-zinc-800 border-2">
                    <h3 className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-4">Rating Distribution</h3>
                    <div className="space-y-2">
                    {[5,4,3,2,1].map(stars => (
                        <div key={stars} className="flex items-center gap-2 text-xs">
                        <span className="w-3 text-zinc-500">{stars}</span>
                        <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                            <div 
                            className="h-full bg-green-600" 
                            style={{ width: `${Math.random() * 80 + 10}%` }} 
                            />
                        </div>
                        </div>
                    ))}
                    </div>

                    <div className="mt-6 pt-6 border-t border-zinc-800 text-center flex flex-col justify-center items-center">
                    <div className="text-3xl font-bold text-black mb-1">
                        {gameReviews.length > 0 ? avgRating.toFixed(1) : "4.2"}
                    </div>
                    <div className="flex items-center justify-center gap-2 mb-3">
                      <StarRating rating={gameReviews.length > 0 ? avgRating : 4} />
                    </div>
                    <div className="text-xs text-black mt-2">Average Rating</div>
                </div>
            </div>
        </div>

        </div>
    );
}

export default GameDetailView;
