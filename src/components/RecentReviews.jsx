import { useState } from "react";
import { MOCK_GAMES, MOCK_REVIEWS } from './../assets/Mock'
import Poster from "./common/Poster";
import StarRating from "./common/StarRating";
import { Heart, User } from "lucide-react";
import { useEffect } from "react";
import { useGames } from "../hooks/useGames";
import { useNavigate } from "react-router-dom";
import { useReviews } from "../hooks/useReviews";

const RecentReviews = () => {
    const reviews = useReviews();
    const games = useGames();
    const [ recentReviews, setRecentReviews ] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
      setRecentReviews([...reviews].sort((a, b) => new Date(b.id) - new Date(a.id)).slice(0, 4));
    }, [ reviews ]);

    const handleGameClick = (game) => {
      navigate(`/game/${game.id}`);
  }

    return(
        <div className="md:col-span-2 space-y-6">
          <div className="flex items-center justify-between border-b border-black pb-2">
            <h2 className="text-black text-sm font-bold uppercase tracking-widest">Recent Reviews</h2>
          </div>
          <div className="space-y-4">
            {recentReviews.map(review => {
              const game = games.find(g => g.id === review.game_id);
              if (!game) return null;
              return (
                <div key={review.id} className="bg-indigo-300 hover:bg-amber-300 border-black border-2 p-4 rounded-xl flex gap-4 hover:border-zinc-700 transition-colors">
                  <div className="shrink-0">
                    <Poster game={game} size="sm" onClick={handleGameClick} className='w-30 h-30' />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-bold text-black hover:underline cursor-pointer" onClick={() => handleGameClick(game)}>{game.title}</span>
                      <span className="text-black text-xs">{game.year}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <StarRating rating={review.rating} />
                      {review.liked && <Heart className="w-3 h-3 text-red-500 fill-red-500" />}
                    </div>
                    <p className="text-black text-sm italic font-serif text-start">"{review.text}"</p>
                    <div className="mt-3 flex items-center gap-2 text-xs text-black">
                      <User className="w-3 h-3" />
                      <span>Reviewed by You</span>
                      <span>•</span>
                      <span>{review.date}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
    );
}

export default RecentReviews;
